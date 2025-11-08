import { initializeApp, cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"

const serviceAccount = {
  type: "service_account",
  project_id: "trufe-assignment",
  private_key_id: "35c6b959db2aaf18c7c5fa56c82a6d22555a4c1b",
  private_key:
    "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCrzwVYl18FGogl\njxvJSPlVY9Nq1kT+igdvQAUKuJiUq0neutVfQMCuZQKQ9lQWzolKN4tzi4onS59I\nY8+sbaMu4OcStU7xnGi9YPrBW53E2RyLul9vHsowSURITU24XQEnBiblgq6fI1QG\neAblO6kFnZK+dKRJKYSBG63hEn98JBBkc6c2pqL4dC47ZmaLAOO+2VOGxWgmM0Ka\nfCMDuFC2YU4hwcswEtpr/y3fG8VF4PPmMB2kokJPAgweP4DybaM1T3IYfjRaS8P2\n4NOpFabJbbRlZtLIH2lhNqW1ZLUs3Qa3dOtozo1U53Ox85e6TJ9lUJlT/ioD7OM4\n11fIHd2DAgMBAAECggEACwNdO12QqLoXqhivVkrIONIKVlnf2FUuvtHiwNouZbFJ\nLe7aCJ4U+9jbvkEcCM46fLhsxv5V38j4L+K+CDaK9FFUXp2irtgw2prh2A0wYtLs\nAoTy4yOdIFVB/ESAS+YiUccSLTogSXExTKza/EzDu+lq46yEb3Aq3z/P+JJ/+4wV\nGHxc/Q+ALA77pho7HR7hUVqwnXj8xF3aW7gP/+kEcrOo7veGn91Bauaoka3+Vsck\n03j5ymTtkcUFDljIuAWFmO2hMdEPIdFiHpTpyfJT38c7PxbrZc/sVmcsgJXyPKZ5\nh/poWzm3GcgyjEuqD2g/Swi9kYNalEdqEN2+jzBg0QKBgQDypXrZEVYuJaXjZi19\nEzUo9uPh9a1SG4LTHCLF9yeXcx15r6AeS3pPHmR/7TsWnmEdOyf9PdO4ZZ3N87Ye\nnHFCdjjkBUEqjsPGg1nlB4HwuGLbLoqndMlNntRbjFRAxBxASVciRM0+gEHonbfV\ntIOHluGv3wqW28aNIWYWoFDTiQKBgQC1Q4t0LPZv2nl8EMQUtmEfYA8pSNiTAPZZ\nGDEKLNyCMSjq5Mnjh8t4le7OV9p3J2Dn/3FZqR/VAW0W5ltfPWnI3KEPLOC4c1Kc\nvrjwh13aYQwgbl1EU4+AtqcYJSMNNHxkSuXiopGWxJoRHMB1evNHv1GQaUGR1q0c\nH2A6FzrJqwKBgQDCWC4j7BHVlkve7bjjY94BOHXfRpISoHxRMEjdvI6WbBogm70o\nZpXJBvPBzrWz8Rihe/8Ug0+vcpxJF7k3nV/NtrjsURUXzA8cUZpPqYq2zkhHe2iM\npSqSo/M8fBIDac+i4dsLVIX7WGjxsllKrnFmyT9sSL3HhLHr2eNVngP+2QKBgGJp\n38cdulcUaS0A9VTBiI2+W7zwfhWiSh4pUkbSAI73Hd4ahbpxOfmofdWuQUC8MpMD\nT4l8l3nQomfyfd2BvHN/xjo1BXVft5S+wC5ncH9mfW0GPsEgFSOvB53GW/eJbZgO\nSi34Uc9nwrZTw/KE5J0ptKERZLZHtgk0x8wCXLqtAoGBAPCIit5aH0oCrSCvtM6Q\nyjJbBS02d4Ai4/H3icTL+J+1XyKqGdwbjNG5tFX8kJssr5mgFzL5vDfznfuh0Vam\nSdgQ4TCaJrHfTEzUp5Fc5coBlItwuBl+Rp25bZBGWlZQk/ub/d5TGSHewgYE4qrN\nkKRXEcL/k7vnri4WeNwJuhTE\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-fbsvc@trufe-assignment.iam.gserviceaccount.com",
  client_id: "104999969227808528965",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url:
    "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40trufe-assignment.iam.gserviceaccount.com",
  universe_domain: "googleapis.com",
}

let adminApp: any = null
let adminDb: any = null

try {
  adminApp = initializeApp(
    {
      credential: cert(serviceAccount as any),
    },
    "admin",
  )
  adminDb = getFirestore(adminApp)
  console.log("[] Firebase Admin SDK initialized successfully")
} catch (error: any) {
  console.error("[] Firebase Admin initialization error:", error.message)
  console.error("[] Full error:", error)
  throw new Error(`Firebase Admin initialization failed: ${error.message}`)
}

export { adminDb, adminApp }
