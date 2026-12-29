const greetings = [
  { lang: "en", text: "Hi" },
  { lang: "hi", text: "\u0928\u092e\u0938\u094d\u0924\u0947" },
  { lang: "mr", text: "\u0928\u092e\u0938\u094d\u0915\u093e\u0930" },
  { lang: "es", text: "Hola" },
  { lang: "de", text: "Hallo" },
];

export default function handler(req, res) {
  res.status(200).json(greetings);
}
