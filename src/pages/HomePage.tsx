import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  QrCode,
  FileCheckIcon,
  GlobeIcon,
  BellRingIcon,
  PieChartIcon,
  UsersIcon,
  ArrowRightIcon } from
'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
export const HomePage = () => {
  const features = [
  {
    icon: ShieldCheckIcon,
    title: 'Secure Payments',
    desc: 'Bank-grade encryption for all transactions, supporting one-time and recurring payments.'
  },
   {
    icon: QrCode,
    title: 'Dynamic QR Codes',
    desc: 'Each receipt gets a unique, cryptographically signed QR code that verifies in under 300ms..'
  },
  {
    icon: FileCheckIcon,
    title: 'Document Verification',
    desc: 'Streamlined upload and admin approval workflows for transcripts, IDs, and certificates.'
  },
  {
    icon: GlobeIcon,
    title: 'Multi-University',
    desc: 'A unified platform handling multiple institutions, each with their own secure portal.'
  },
  {
    icon: BellRingIcon,
    title: 'Real-time Notifications',
    desc: 'Automated alerts for pending documents, upcoming deadlines, and payment statuses.'
  },
  {
    icon: PieChartIcon,
    title: 'Analytics & Reports',
    desc: 'Comprehensive dashboards for admins to track revenue, verifications, and user activity.'
  },
  {
    icon: UsersIcon,
    title: 'Role-Based Access',
    desc: 'Strict permission controls for students, university admins, and platform super-admins.'
  }];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6
            }}>
            
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2"></span>
              The Future of University Administration
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Streamline Student{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Payments & Verification
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              A secure platform for universities to record student payments, generate <strong>QR-code</strong> receipts, and instantly verify payment authenticity while students track their payment history and balances.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/register"
                className="inline-flex justify-center items-center px-6 py-3.5 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
                
                Get Started
                <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex justify-center items-center px-6 py-3.5 border border-slate-300 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="relative">
            
            {/* Abstract UI Illustration */}
            <div className="relative rounded-2xl bg-white shadow-2xl border border-slate-100 p-6 overflow-hidden">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-gradient-to-tr from-emerald-400 to-teal-400 rounded-full opacity-20 blur-2xl"></div>

              <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-600 font-bold text-sm">
                      JD
                    </span>
                  </div>
                  <div>
                    <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 w-16 bg-slate-100 rounded"></div>
                  </div>
                </div>
                <div className="h-8 w-20 bg-emerald-50 rounded-full border border-emerald-100"></div>
              </div>

              <div className="space-y-4 mb-8">
                {[1, 2, 3].map((i) =>
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center">
                        <FileCheckIcon className="w-5 h-5 text-indigo-500" />
                      </div>
                      <div>
                        <div className="h-4 w-32 bg-slate-200 rounded mb-2"></div>
                        <div className="h-3 w-20 bg-slate-100 rounded"></div>
                      </div>
                    </div>
                    <div className="h-6 w-16 bg-slate-200 rounded-full"></div>
                  </div>
                )}
              </div>

              <div className="p-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-indigo-100 text-sm mb-1">
                      Total Paid
                    </div>
                    <div className="text-3xl font-bold">$15,400</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <ShieldCheckIcon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}>
              
              <div className="text-4xl font-bold text-indigo-600 mb-2">50+</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                Universities
              </div>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.1
              }}>
              
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                100K+
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                Students
              </div>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.2
              }}>
              
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                $50M+
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                Processed
              </div>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.3
              }}>
              
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                99.9%
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                Uptime
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Everything you need to manage student finances
            </h2>
            <p className="text-lg text-slate-600">
              A comprehensive suite of tools built specifically for higher
              education institutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1
              }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">
              A seamless experience from registration to graduation.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center relative">
                <div className="w-24 h-24 mx-auto bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg mb-6 border-8 border-white">
                  1
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Register & Connect
                </h3>
                <p className="text-slate-600">
                  Students create an account and link to their specific
                  university portal.
                </p>
              </div>
              <div className="text-center relative">
                <div className="w-24 h-24 mx-auto bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg mb-6 border-8 border-white">
                  2
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Verify Documents
                </h3>
                <p className="text-slate-600">
                  Upload required IDs and transcripts for quick admin approval.
                </p>
              </div>
              <div className="text-center relative">
                <div className="w-24 h-24 mx-auto bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg mb-6 border-8 border-white">
                  3
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Pay Securely
                </h3>
                <p className="text-slate-600">
                  Settle tuition fees or set up recurring subscriptions with
                  ease.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to modernize your university payments?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Join dozens of institutions already using UniPay to streamline their
            administrative workflows.
          </p>
          <Link
            to="/register"
            className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-slate-900 bg-white hover:bg-slate-50 transition-colors shadow-lg">
            
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>);

};