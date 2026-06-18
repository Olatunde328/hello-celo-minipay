// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract HelloCelo {

    string public message =
    "Hello from my first Celo contract";

    function updateMessage(
        string memory newMessage
    ) public {
        message = newMessage;
    }
}
