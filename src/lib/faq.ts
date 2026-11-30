// Questions shown on the page and listed in /llms.txt.

export const FAQ: readonly { question: string; answer: string }[] = [
  {
    question: "How do I give my Packet Tracer lab to ChatGPT, Claude or another AI?",
    answer:
      "Drop the .pkt or .pka above, keep \"Decrypt to simplified JSON\" selected and press Decrypt. Download the .json and attach or paste it at the start of the chat, then ask your question, for example why a ping fails or what is still missing from the activity.",
  },
  {
    question: "Why not just send the AI a screenshot?",
    answer:
      "A screenshot only shows the layout. The JSON carries what the AI actually needs to troubleshoot: every device's config lines, IP addresses and masks, VLANs, and which port is cabled to which.",
  },
  {
    question: "JSON or XML: which one should I use?",
    answer:
      "JSON for AI, almost always. It keeps the configs and addressing but is far smaller. Choose native XML only when you need the complete file, for example to edit it. To save even more space, turn off metadata and pretty print.",
  },
  {
    question: "Can I edit the lab and open it in Packet Tracer again?",
    answer:
      "Yes, through XML. Decrypt to native XML, edit it, then drop the .xml back in and press Encrypt to get a .pkt. The JSON is a one-way summary and can't be turned back into a .pkt.",
  },
  {
    question: "Is my file uploaded anywhere?",
    answer:
      "No. Everything runs in your browser and nothing is sent to a server. It's free and needs no account.",
  },
  {
    question: "Why does my file fail to decrypt?",
    answer:
      "The file is verified before it is unpacked. If that check fails, the file is damaged, isn't a Packet Tracer .pkt or .pka, or was saved in a format this tool doesn't read.",
  },
];
