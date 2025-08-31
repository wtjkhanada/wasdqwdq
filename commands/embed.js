import { SlashCommandBuilder, EmbedBuilder } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("embed")
  .setDescription("Create a custom embed message")
  .addStringOption(option =>
    option.setName("title").setDescription("Embed title").setRequired(true))
  .addStringOption(option =>
    option.setName("description").setDescription("Embed description").setRequired(true));

export async function execute(interaction) {
  const title = interaction.options.getString("title");
  const description = interaction.options.getString("description");

  const embed = new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(0x5865F2);

  await interaction.reply({ embeds: [embed] });
}
