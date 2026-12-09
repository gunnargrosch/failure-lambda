"use strict";
const failureLambda = require("@steadybit/failure-lambda");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const dynamoDb = DynamoDBDocumentClient.from(new DynamoDBClient());

exports.handler = failureLambda(async (event, context) => {
  const contents = "Hello failureLambda!";
  try {
    await dynamoDb.send(
      new PutCommand({
        TableName: process.env.FAILURE_INJECTION_TABLE,
        Item: {
          id: Date.now(),
          contents: contents,
        },
      }),
    );
  } catch (err) {
    console.log(err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: err.message,
      }),
    };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: contents,
    }),
  };
});
