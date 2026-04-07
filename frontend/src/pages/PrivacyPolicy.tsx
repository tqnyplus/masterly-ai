import { motion } from "framer-motion";
import { Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <Link to="/" className="p-2 rounded-lg hover:bg-muted">
          <ArrowRight size={18} />
        </Link>
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
          <Shield size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">سياسة الخصوصية</h1>
          <p className="text-sm text-muted-foreground">آخر تحديث: {new Date().toLocaleDateString("ar-EG")}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl border border-border p-6 md:p-8 prose prose-sm dark:prose-invert max-w-none"
      >
        <h2>مقدمة</h2>
        <p>
          نرحب بكم في منصة Masterly AI. نحن نلتزم بحماية خصوصيتكم وبياناتكم الشخصية.
          توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتكم عند استخدام منصتنا.
        </p>

        <h2>المعلومات التي نجمعها</h2>
        <h3>المعلومات الشخصية</h3>
        <ul>
          <li>الاسم وعنوان البريد الإلكتروني عند التسجيل</li>
          <li>معلومات الملف الشخصي التي تقدمها طوعاً</li>
          <li>المحتوى الذي تنشئه باستخدام أدواتنا</li>
        </ul>

        <h3>معلومات الاستخدام</h3>
        <ul>
          <li>سجل الأدوات المستخدمة والنشاطات</li>
          <li>إحصائيات الاستخدام (عدد المقالات، الكلمات، إلخ)</li>
          <li>بيانات الجهاز والمتصفح</li>
          <li>عنوان IP وبيانات الموقع الجغرافي التقريبي</li>
        </ul>

        <h2>ملفات تعريف الارتباط (الكوكيز)</h2>
        <p>نستخدم ملفات تعريف الارتباط للأغراض التالية:</p>
        <ul>
          <li><strong>كوكيز ضرورية:</strong> لتشغيل المنصة وتذكر تفضيلاتك (مثل الوضع الداكن)</li>
          <li><strong>كوكيز تحليلية:</strong> لفهم كيفية استخدامك للمنصة وتحسين تجربتك</li>
          <li><strong>كوكيز إعلانية:</strong> لعرض إعلانات مخصصة عبر Google AdSense</li>
        </ul>

        <h2>Google AdSense</h2>
        <p>
          نستخدم Google AdSense لعرض الإعلانات على منصتنا. يستخدم Google ملفات تعريف الارتباط
          لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو مواقع أخرى.
          يمكنك إلغاء الاشتراك في الإعلانات المخصصة من خلال زيارة{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary">
            إعدادات الإعلانات من Google
          </a>.
        </p>

        <h2>كيف نستخدم معلوماتك</h2>
        <ul>
          <li>تقديم خدمات المنصة وتحسينها</li>
          <li>تخصيص تجربة المستخدم</li>
          <li>إرسال إشعارات مهمة</li>
          <li>تحليل أنماط الاستخدام لتحسين الأداء</li>
          <li>عرض إعلانات مخصصة</li>
        </ul>

        <h2>حماية البيانات</h2>
        <p>
          نتخذ تدابير أمنية مناسبة لحماية بياناتكم من الوصول غير المصرح به أو التعديل أو الإفشاء.
          يتم تخزين البيانات محلياً على جهازكم ولا يتم مشاركتها مع أطراف ثالثة باستثناء ما هو موضح
          في هذه السياسة.
        </p>

        <h2>حقوقك</h2>
        <ul>
          <li>حق الوصول إلى بياناتك الشخصية</li>
          <li>حق تصحيح البيانات غير الدقيقة</li>
          <li>حق حذف بياناتك</li>
          <li>حق الاعتراض على معالجة بياناتك</li>
          <li>حق نقل بياناتك</li>
        </ul>

        <h2>التعديلات على هذه السياسة</h2>
        <p>
          قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر.
          سنقوم بإعلامكم بأي تغييرات جوهرية عبر إشعار على المنصة.
        </p>

        <h2>اتصل بنا</h2>
        <p>
          إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا عبر البريد الإلكتروني:
          <a href="mailto:privacy@masterly.ai" className="text-primary"> privacy@masterly.ai</a>
        </p>
      </motion.div>
    </div>
  );
}
