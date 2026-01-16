

export const MessageTypeDef = `#graphql

    type Conversation{
        _id: ID!
        isGroup:Boolean
        name: String
        createdBy: User
        participants:[Participant]
        messages:[Message]
    }

    enum ROLE{
        MEMBER
        ADMIN 
    }

    type Participant{
        user: User 
        role: ROLE
        joinedAt: DateTime
    }
    type Message{
        sender: String
        content:String!
        replyTo: ID
        isDeleted: Boolean
        editedAt: Boolean
    }

    input MessageInput{
        content:String!
        senderId:ID!
        roomId:ID!
    }

    type Query{
   
        chatRooms(userId:ID!): [Conversation]
        chatRoom(roomId:ID!): [Message]

    }
    type Mutation{
        createMessage(messageInput: MessageInput): Message!
    }

    type Subscription{
        messageCreated(roomId:ID!): Message
    }
`