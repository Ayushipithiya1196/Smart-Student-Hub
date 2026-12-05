import dns from 'dns';
import mongoose from 'mongoose';

const LOCAL_URI = 'mongodb://127.0.0.1:27017/smart_student_hub';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || LOCAL_URI;
  try {
    if (uri.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Warning: ${error.message}`);
    if (uri !== LOCAL_URI) {
      try {
        console.log('🔄 Attempting fallback to local MongoDB...');
        const fallbackConn = await mongoose.connect(LOCAL_URI, {
          serverSelectionTimeoutMS: 3000,
        });
        console.log(`✅ MongoDB Connected (local fallback): ${fallbackConn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.warn(`⚠️ Local MongoDB fallback failed: ${fallbackError.message}`);
      }
    }
    console.warn(`💡 Tip: Ensure MongoDB service is running locally on port 27017, or set MONGODB_URI in server/.env to your MongoDB Atlas connection string.`);
  }
};

export default connectDB;
