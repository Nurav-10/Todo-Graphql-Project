export const todoSchema = `#graphql
scalar Date

type Todo {
  id: Int!
  todo: String!
  completed: Boolean!
  createdAt: Date!
}

type message{
  message:String
}

type Query {
  todos: [Todo!]!
  getTodo(id:Int):Todo
  fetchAllCompletedTodos:[Todo!]!
}

type Mutation{
   createTodo(todo:String!):Todo!
   deleteTodo(id:Int!):Todo!
   updateTodo(id:Int!,todo:String):Todo
   toggleState(id:Int!):message
}
`;
