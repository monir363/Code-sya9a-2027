import PiNetwork from 'pi-backend';
// وداخل الدالة handler:
const PiClient = PiNetwork.default || PiNetwork;
const pi = new PiClient(process.env.PI_API_KEY, process.env.PI_WALLET_SEED);
