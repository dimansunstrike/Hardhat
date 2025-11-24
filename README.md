Hardhat + React token vending machine — Lab project skeleton
============================================================

What is included
- contracts/Token.sol
- test/Token.js
- ignition/modules/TokenDeploy.js
- app/ (React Vite app)
- hardhat.config.js
- package.json (root and app)
- uploaded instructions PDF copied as Hardhat_project_instructions.pdf

Quick setup (requires Node.js 20, npm)
-------------------------------------
1. Install root dependencies:
   npm i

2. Install app dependencies and run dev server:
   cd app
   npm i
   npm run dev

3. Compile contracts:
   npx hardhat compile

4. Run tests:
   npx hardhat test

5. Run local node (separate terminal):
   npx hardhat node

6. Deploy with ignition (after node is running):
   npx hardhat ignition deploy ignition/modules/TokenDeploy.js --network localhost

7. Update CONTRACT_ADDRESS in app/src/App.js with deployed address and open the app.

Notes
-----
- This is a fully offline project skeleton. To actually compile, test and run the project you need Node.js and the usual developer toolchain.
- The included React app is minimal and expects MetaMask connected to hardhat network (RPC http://127.0.0.1:8545, Chain ID 31337).
