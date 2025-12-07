import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  TrendingDown, 
  Bot, 
  Shield, 
  Zap, 
  BarChart3,
  Wallet,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Globe,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';
import BlurText from '@/components/BlurText';
import ChromaGrid, { ChromaItem } from '@/components/ChromaGrid';

const Home = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const features = [
    {
      icon: TrendingUp,
      title: t('home.features.income.title'),
      description: t('home.features.income.description'),
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    },
    {
      icon: TrendingDown,
      title: t('home.features.expenses.title'),
      description: t('home.features.expenses.description'),
      color: 'text-red-500',
      bgColor: 'bg-red-500/10'
    },
    {
      icon: Bot,
      title: t('home.features.ai.title'),
      description: t('home.features.ai.description'),
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: BarChart3,
      title: t('home.features.analytics.title'),
      description: t('home.features.analytics.description'),
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Target,
      title: t('home.features.goals.title'),
      description: t('home.features.goals.description'),
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10'
    },
    {
      icon: Shield,
      title: t('home.features.security.title'),
      description: t('home.features.security.description'),
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10'
    }
  ];

  const benefits = [
    t('home.benefits.1'),
    t('home.benefits.2'),
    t('home.benefits.3'),
    t('home.benefits.4')
  ];

  const financeCards: ChromaItem[] = [
    {
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
      title: t('home.cards.savings.title'),
      subtitle: t('home.cards.savings.description'),
      borderColor: '#10B981',
      gradient: 'linear-gradient(145deg, #10B981, #000)',
      url: '/signup'
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      title: t('home.cards.investment.title'),
      subtitle: t('home.cards.investment.description'),
      borderColor: '#3B82F6',
      gradient: 'linear-gradient(180deg, #3B82F6, #000)',
      url: '/signup'
    },
    {
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      title: t('home.cards.budget.title'),
      subtitle: t('home.cards.budget.description'),
      borderColor: '#8B5CF6',
      gradient: 'linear-gradient(165deg, #8B5CF6, #000)',
      url: '/signup'
    },
    {
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop',
      title: t('home.cards.goals.title'),
      subtitle: t('home.cards.goals.description'),
      borderColor: '#F59E0B',
      gradient: 'linear-gradient(195deg, #F59E0B, #000)',
      url: '/signup'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 md:px-8">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">{t('home.hero.badge')}</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              <BlurText text={t('home.hero.title')} delay={0.3} />
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              <BlurText text={t('home.hero.description')} delay={0.6} />
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                asChild
                size={isMobile ? "default" : "lg"}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link to="/signup">
                  {t('home.hero.cta.primary')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size={isMobile ? "default" : "lg"}
                className="border-2"
              >
                <Link to="/login">
                  {t('home.hero.cta.secondary')}
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-12 max-w-4xl mx-auto"
            >
              {[
                { label: t('home.stats.users'), value: '10K+' },
                { label: t('home.stats.transactions'), value: '1M+' },
                { label: t('home.stats.countries'), value: '50+' },
                { label: t('home.stats.satisfaction'), value: '98%' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 md:px-8 bg-background/50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              <BlurText text={t('home.features.title')} delay={0.2} />
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <BlurText text={t('home.features.subtitle')} delay={0.4} />
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass-card p-6 h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 bg-background/80">
                    <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-br from-primary/5 via-background to-purple-500/5">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                <BlurText text={t('home.benefits.title')} delay={0.2} />
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-lg text-foreground">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Card className="glass-card p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('home.mobile.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('home.mobile.description')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('home.multilang.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('home.multilang.description')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Lock className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('home.security.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('home.security.description')}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Finance Cards Section with Chroma Grid */}
      <section className="py-20 px-4 md:px-8 bg-background overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 md:mb-6 px-4">
              <BlurText text={t('home.cards.title')} delay={0.2} />
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto px-4 leading-relaxed">
              <BlurText text={t('home.cards.subtitle')} delay={0.4} />
            </p>
          </motion.div>

          <div style={{ minHeight: '700px', position: 'relative', padding: '2rem 0' }}>
            <ChromaGrid 
              items={financeCards}
              radius={350}
              damping={0.45}
              fadeOut={0.6}
              ease="power3.out"
              className="min-h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Card className="glass-card p-8 md:p-12 bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 border-2 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                <BlurText text={t('home.cta.title')} delay={0.2} />
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                <BlurText text={t('home.cta.description')} delay={0.4} />
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link to="/signup">
                  {t('home.cta.button')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

