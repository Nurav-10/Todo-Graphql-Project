import {prisma} from '../../config/database.js'

const todoResolver={
   Query:{
      todos:async()=>{
         return await prisma.todo.findMany({orderBy:{
         id:"desc"   
         }})
      },
      getTodo:async(_,args:{id:number})=>{
         return await prisma.todo.findUnique({
            where:{
               id:args.id
            }
         })
      },
      fetchAllCompletedTodos:async()=>{
         return await prisma.todo.findMany({
            where:{
               completed:true
            }
         })
      }
   },
   Mutation:{
      createTodo:async(_,args:{todo:string})=>{
         return await prisma.todo.create({data:{todo:args.todo,completed:false}})
      },
     deleteTodo:async(_,args:{id:number})=>{
      return await prisma.todo.delete({where:{id:args.id}})
      },
      updateTodo:async(_,args:{id:number,todo:string})=>{
         const {id,todo}=args;
          return await prisma.todo.update({
            data:{
               todo:todo
            },
           where:{
            id:id
           }
         })
      },
      toggleState:async(_,args:{id:number})=>{
         const ifExist=await prisma.todo.findUnique({where:{id:args.id}})
         if(!ifExist) return{
            message:"Todo didn't exist"
         }

         await prisma.todo.update({
            data:{
               completed:true
            },
               where:{
                  id:args.id
               }
      })

      return {
         message:'Toggle state successfully'
      }
      }
   }
}
export default todoResolver;