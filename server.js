const fastify = require('fastify')()

fastify.get('/', async(request, reply) => {
    return {hello: 'world'}
})

const iniciar = async () => {

    try{
        await fastify.listen({port: 3000})
        console.log('Servidor rodando na porta 3000!')
    }catch(error){
        console.log(error);
        process.exit(1);
    }

}

iniciar();