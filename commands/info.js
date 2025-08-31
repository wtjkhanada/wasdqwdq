import { SlashCommandBuilder } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("info")
  .setDescription("Show bot info");

export async function execute(interaction) {
  await interaction.reply("🤖 This is a custom embed bot running on Replit!");
}
