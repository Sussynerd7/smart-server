const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const uri =`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}newuser@cluster1.y5ibgnh.mongodb.net/?appName=Cluster1`;
const express = require('express');
const cors = require('cors');
require('dotenv').config()
console.log(process.env)



const app = express();
const port = process.env.PORT || 3000;
//middileware
app.use(cors());
app.use(express.json());
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
app.get('/', (req, res) => {
  res.send('Smart server is running......')
});








async function run() {
  try {
    await client.connect();
    const db = client.db('smart-deals');
    const prodcollection = db.collection('productss');
    const bids = db.collection('bidcol')
    const userscollection = db.collection('users')

    app.get('/products', async (req, res) => {
            // const projectFields = { title: 1, price_min: 1, price_max: 1, image: 1 }
            // const cursor = productsCollection.find().sort({ price_min: -1 }).skip(2).limit(2).project(projectFields);

            console.log(req.query)
            const email = req.query.email;
            const query = {}
            if (email) {
                query.email = email;
            }

            const cursor = prodcollection.find(query);
            const result = await cursor.toArray();
            res.send(result)
        });
        app.get('/product/bids/:productId',async (req,res) => {
  const productId = req.params.productId;
console.log('product',productId);
  const query ={product:productId};
  const cursor = bids.find(query).sort({amount:-1});
  const result = await cursor.toArray();
  res.send(result)

})
 app.get('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await prodcollection.findOne(query);
            res.send(result);
        })
        app.get('/latest-products', async (req, res) => {
            const cursor = prodcollection.find().sort({ created_at: -1 }).limit(6);
            const result = await cursor.toArray();
            res.send(result);
        })
    app.patch('/products/:id', async (req, res) => {
      const id = req.params.id;
      const updatedproduct = req.body;
      const query = { _id: new ObjectId(id) }
      const update = {
        $set: {
          name: updatedproduct.name,
          price: updatedproduct.price
        }
      }
      const result = await collection.updateOne(query, update);
      res.send(result)
    })
app.post('/bids', async (req,res) => {
  console.log('bids',req.body)
   const newbid = req.body;
   const result = await bids.insertOne(newbid);
   res.send(result)
})

  app.delete('/bids/:id', async (req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await collection.deleteOne(query);
    res.send(result);
});
app.post('/users', async (req,res) => {
  const newuser = req.body;
  const email =req.body.email;
  const query = {email:email};
  const existinguser = await userscollection.findOne(query);

  if(existinguser){
     res.send({message: 'user already exists'})
  }else{
      const result = await userscollection.insertOne(newuser);
res.send(result);
  }

})

    app.get('/bids', async (req, res) => {
      const email = req.query.email
      const query = {};
      if (email) {
        query.customeremail = email;
      }
      const cursos = bids.find(query);
      const result = await cursos.toArray();
      res.send(result)
    });
  
    await client.db('admin').command({ ping: 1 });
    console.log('pinged')
  }
  finally {

  }
}
run().catch(console.dir);


app.listen(port, () => {
  console.log(`Smart server is on ${port}  `)
})







