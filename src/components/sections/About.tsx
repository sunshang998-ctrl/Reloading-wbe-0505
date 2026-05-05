import { motion } from 'motion/react';

export const About = () => {
  return (
    <section id="关于我们" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center text-center"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-[2px] bg-brand-dark" />
        </div>
        <h2 className="text-5xl md:text-6xl mb-12 font-display uppercase tracking-widest text-brand-dark font-black">About Us</h2>
        <div className="text-gray-600 font-light leading-[2] text-left text-[13px] md:text-[15px] tracking-[0.2em] md:tracking-[0.3em] max-w-3xl">
          <p className="indent-[2em]">
            「RELOADING Architects 重载建筑设计工作室」 成立于2025年。始终以全球化视野为航标，深度扎根于设计研究与项目实践的沃土。我们以思辨为帆、逻辑为桨，在当代建筑与空间的浩瀚海洋中，精准洞察其微妙且紧密的关系，挖掘那些被忽视的潜在价值。在创作矩阵里，建筑设计是我们的宏伟蓝图，勾勒城市未来的模样；室内空间设计是我们的细腻笔触，雕琢生活的每一处精致；装置与艺术品是我们的情感载体，传递独特的艺术语言；当代影像与多媒体制作是我们的多元窗口，展现世界的缤纷色彩。我们借由这些形式，悄然重塑当代人的审美格局与思想维度。同时，我们紧握前沿技术利刃，与当代艺术家、设计师携手跨界。以先锋设计思维为刃，无畏地劈开“新”领域的未知迷雾，不断突破创意的藩篱，引领设计潮流新方向。
          </p>
        </div>
      </motion.div>
    </section>
  );
};
