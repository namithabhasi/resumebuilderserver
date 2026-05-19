//import json-server library

const jsonserver=require('json-server');

// create an application named server

const server = jsonserver.create();

//create router path to db.json data

const router=jsonserver.router('db.json');

// loads set of preconfigured middleware

const middleware=jsonserver.defaults();

//define port 

const port= process.env.port || 3000

//pass the created application through middleware or routes

server.use(middleware);
server.use(router);

//

server.listen(port,()=>{
    console.log(`jsonserver listening to port ${port}`);
    
})