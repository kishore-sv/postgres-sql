const Pool=require('pg').Pool;

const pool=new Pool({
  user:"postgres",
  password:"root",
  host:"localhost",
  port:5432,
  database:"kishore"
});

module.exports=pool;
