const Razorpay = require('razorpay');

const ids = [
  'rzp_test_TW7wwq5RNGdYzL'
];
const secrets = [
  'uJO6J6maTU7Z42yNkfv3dlKe',
  'uJ06J6maTU7Z42yNkfv3dlKe',
  'uJO6J6maTU7Z42yNkfv3dIKe',
  'uJ06J6maTU7Z42yNkfv3dIKe',
  'uJO6J6maTU7Z42yNkfv3d1Ke',
  'UJO6J6maTU7Z42yNKfv3dKe'
];

async function run() {
  for (let id of ids) {
    for (let sec of secrets) {
      const rzp = new Razorpay({ key_id: id, key_secret: sec });
      try {
        await rzp.orders.create({ amount: 100, currency: "INR" });
        console.log(`SUCCESS: ID=${id} SEC=${sec}`);
        return;
      } catch(e) {}
    }
  }
  console.log("No match found");
}
run();
