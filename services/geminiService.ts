
import type { CrowdData, GeneratedRiskAssessment } from '../types';
import { AlertLevel } from '../types';

/**
 * Generates a risk assessment based on crowd data.
 * This is a local simulation that replaces the previous Gemini API call.
 * @param data The real-time crowd data.
 * @returns A promise that resolves to a generated risk assessment.
 */
export const generateRiskAssessment = async (data: CrowdData): Promise<GeneratedRiskAssessment> => {
  // This is a mock implementation that mimics the logic previously sent to the Gemini API.
  // It allows the frontend to run without a live backend connection.

  let alertLevel = AlertLevel.Info;
  let description = "All systems nominal. Crowd conditions are stable.";
  let paMessage = "Enjoy your time at the event. Please be aware of your surroundings and stay hydrated.";
  let dispatchMessage = "No action required. Monitor standard channels.";

  const { density, flow, noiseLevel, temperature } = data;

  // Red alert condition: Imminent danger
  if (density > 95 && flow < 10 && noiseLevel > 80) {
    alertLevel = AlertLevel.Red;
    description = `CRITICAL RISK: Crowd density at ${density.toFixed(0)}% and flow at ${flow.toFixed(0)}% with high noise level of ${noiseLevel.toFixed(0)}%. Risk of crush is imminent.`;
    paMessage = "ATTENTION! The area is dangerously overcrowded. For your safety, please move away from the central plaza immediately. Follow directions from staff. ध्यान दें! यह क्षेत्र खतरनाक रूप से भीड़भाड़ वाला है। अपनी सुरक्षा के लिए, कृपया तुरंत सेंट्रल प्लाजा से दूर चले जाएँ। कर्मचारियों के निर्देशों का पालन करें।";
    dispatchMessage = "URGENT: Level Red crowd crush risk at Main Plaza. All available units respond immediately to create space and guide public to exits.";
  }
  // Orange alert condition: High risk, potential for danger
  else if ((density > 85 && flow < 20) || noiseLevel > 70) {
    alertLevel = AlertLevel.Orange;
    description = `High Risk: Crowd density at ${density.toFixed(0)}% and flow is low at ${flow.toFixed(0)}%. Increased noise level at ${noiseLevel.toFixed(0)}% suggests distress.`;
    paMessage = "Attention: The area is becoming very crowded. Please move towards less crowded spaces to ensure everyone's safety. ध्यान दें: यह क्षेत्र बहुत भीड़भाड़ वाला होता जा रहा है। कृपया सभी की सुरक्षा सुनिश्चित करने के लिए कम भीड़ वाली जगहों की ओर बढ़ें।";
    dispatchMessage = "Dispatch team to Zone A. Monitor crowd pressure and prepare for potential evacuation routing. High risk of incident.";
  }
  // Yellow alert condition: Moderate risk, situation needs monitoring
  else if (density > 70 || flow < 40 || (density > 60 && temperature > 35)) {
    alertLevel = AlertLevel.Yellow;
    description = `Moderate Risk: Crowd density is increasing to ${density.toFixed(0)}%. Flow is reducing. Temperature of ${temperature.toFixed(1)}°C is an additional factor.`;
    paMessage = "For your comfort and safety, please be aware that crowd density is increasing. Please keep moving and stay hydrated. अपनी सुविधा और सुरक्षा के लिए, कृपया ध्यान रखें कि भीड़ का घनत्व बढ़ रहा है। कृपया चलते रहें और हाइड्रेटेड रहें।";
    dispatchMessage = "Team on standby. Observe crowd behavior in Zone C and B for signs of distress or blockages.";
  }
  // Info level (default): Conditions are normal
  else {
    alertLevel = AlertLevel.Info;
    description = `Low Risk: Crowd conditions are stable. Density: ${density.toFixed(0)}%, Flow: ${flow.toFixed(0)}%.`;
    paMessage = "Welcome. We are monitoring conditions to ensure your safety. Enjoy the event. आपका स्वागत है। हम आपकी सुरक्षा सुनिश्चित करने के लिए स्थितियों की निगरानी कर रहे हैं। कार्यक्रम का आनंद लें।";
    dispatchMessage = "Standby. All parameters are within normal limits.";
  }

  // Simulate a delay to mimic network latency of an API call
  await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 300));

  return {
    alertLevel,
    description,
    paMessage,
    dispatchMessage,
  };
};
