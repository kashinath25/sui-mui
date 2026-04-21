import { Schema, model } from 'mongoose';

const exampleSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ExampleModel = model('Example', exampleSchema);

export { ExampleModel };