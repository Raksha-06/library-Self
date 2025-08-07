const session = await mongoose.startSession(); // Start a session
session.startTransaction(); // Start the transaction

try {
  // Step 1: Find the book
  const book = await Book.findOne({ _id: bookId }).session(session);

  // Step 2: Check if book is available
  if (book && book.stock > 0) {
    // Step 3: Decrease stock by 1
    book.stock -= 1;
    await book.save(); // Save the updated book document

    // Step 4: Create a Stripe checkout session
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: book.title },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${req.protocol}://${req.get(
        "host"
      )}/api/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.protocol}://${req.get("host")}/api/payment-cancelled`,
    });

    // Step 5: Commit the transaction if all operations are successful
    await session.commitTransaction();
    res.status(200).json({ sessionId: stripeSession.id }); // Respond with the session ID
  } else {
    // If the book is out of stock, abort the transaction
    await session.abortTransaction();
    res.status(400).json({ message: "Book is out of stock" });
  }
} catch (error) {
  // If any error occurs, abort the transaction
  await session.abortTransaction();
  res.status(500).json({ message: error.message });
} finally {
  // End the session
  session.endSession();
}
