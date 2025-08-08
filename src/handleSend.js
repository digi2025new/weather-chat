const ROLL_NUMBER = "2020310013"; // Your roll number

const handleSend = async (input) => {
  if (!input.trim()) return "";

  try {
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 1000));

    // Mock AI weather response
    const location = input.split(" ").slice(-1)[0];
    const mockReply = `🌤️ The weather in ${location} is warm and breezy at 28°C.`;

    return mockReply;
  } catch (error) {
    console.error("Mock error:", error);
    return "❌ Failed to fetch response";
  }
};

export default handleSend;
