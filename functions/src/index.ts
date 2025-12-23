import { onRequest } from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import { defineSecret } from "firebase-functions/params";
import TelegramBot from "node-telegram-bot-api";
import axios from "axios";

const telegramBotToken = defineSecret("TELEGRAM_BOT_TOKEN");
const telegramChatId = defineSecret("TELEGRAM_CHAT_ID");
const githubPat = defineSecret("GITHUB_PAT");

const GITHUB_OWNER = "kesaruhasun";
const GITHUB_REPO = "kesarume_website";

export const telegramWebhook = onRequest({ secrets: [telegramBotToken, telegramChatId, githubPat] }, async (req, res) => {
    const token = telegramBotToken.value();
    const chatIdSecret = telegramChatId.value();
    const pat = githubPat.value();

    if (!token) {
        logger.error("TELEGRAM_BOT_TOKEN is missing");
        res.sendStatus(500);
        return;
    }

    const bot = new TelegramBot(token);

    try {
        const { body } = req;

        // Check if it's a valid update
        if (!body || !body.message) {
            res.sendStatus(200);
            return;
        }

        const chatId = body.message.chat.id;
        const text = body.message.text;

        // Security Check: Only allow owner
        if (chatId.toString() !== chatIdSecret) {
            logger.warn(`Unauthorized access attempt from Chat ID: ${chatId}`);
            await bot.sendMessage(chatId, "⛔ You are not authorized to deploy this site.");
            res.sendStatus(200);
            return;
        }

        if (text === "/deploy") {
            if (!pat) {
                await bot.sendMessage(chatId, "❌ GitHub PAT is missing in configuration.");
                res.sendStatus(200);
                return;
            }

            await bot.sendMessage(chatId, "🚀 Initiating Deployment Sequence...");

            // Trigger GitHub Action
            try {
                await axios.post(
                    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/dispatches`,
                    { event_type: "deploy_trigger" },
                    {
                        headers: {
                            Accept: "application/vnd.github.v3+json",
                            Authorization: `token ${pat}`,
                        },
                    }
                );
                await bot.sendMessage(chatId, "✅ Signal sent to GitHub! Build should start in seconds.");
            } catch (error: any) {
                logger.error("GitHub API Error", error);
                await bot.sendMessage(chatId, `❌ Failed to trigger GitHub: ${error.message}`);
            }
        } else if (text === "/start") {
            await bot.sendMessage(chatId, "Welcome commander. Use /deploy to update the site.");
        } else {
            await bot.sendMessage(chatId, "Unknown command. Use /deploy.");
        }

    } catch (error) {
        logger.error("Bot Error", error);
    }

    res.sendStatus(200);
});
