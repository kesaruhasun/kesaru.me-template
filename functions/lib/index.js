"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.telegramWebhook = void 0;
const https_1 = require("firebase-functions/v2/https");
const logger = __importStar(require("firebase-functions/logger"));
const params_1 = require("firebase-functions/params");
const node_telegram_bot_api_1 = __importDefault(require("node-telegram-bot-api"));
const axios_1 = __importDefault(require("axios"));
const telegramBotToken = (0, params_1.defineSecret)("TELEGRAM_BOT_TOKEN");
const telegramChatId = (0, params_1.defineSecret)("TELEGRAM_CHAT_ID");
const githubPat = (0, params_1.defineSecret)("GITHUB_PAT");
const GITHUB_OWNER = "kesaruhasun";
const GITHUB_REPO = "kesarume_website";
exports.telegramWebhook = (0, https_1.onRequest)({ secrets: [telegramBotToken, telegramChatId, githubPat] }, async (req, res) => {
    const token = telegramBotToken.value();
    const chatIdSecret = telegramChatId.value();
    const pat = githubPat.value();
    if (!token) {
        logger.error("TELEGRAM_BOT_TOKEN is missing");
        res.sendStatus(500);
        return;
    }
    const bot = new node_telegram_bot_api_1.default(token);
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
                await axios_1.default.post(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/dispatches`, { event_type: "deploy_trigger" }, {
                    headers: {
                        Accept: "application/vnd.github.v3+json",
                        Authorization: `token ${pat}`,
                    },
                });
                await bot.sendMessage(chatId, "✅ Signal sent to GitHub! Build should start in seconds.");
            }
            catch (error) {
                logger.error("GitHub API Error", error);
                await bot.sendMessage(chatId, `❌ Failed to trigger GitHub: ${error.message}`);
            }
        }
        else if (text === "/start") {
            await bot.sendMessage(chatId, "Welcome commander. Use /deploy to update the site.");
        }
        else {
            await bot.sendMessage(chatId, "Unknown command. Use /deploy.");
        }
    }
    catch (error) {
        logger.error("Bot Error", error);
    }
    res.sendStatus(200);
});
//# sourceMappingURL=index.js.map