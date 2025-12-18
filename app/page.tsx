"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";

import {
  Github,
  Twitter,
  Youtube,
  Mail,
  MapPin,
  Link as LinkIcon,
} from "lucide-react";

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xs font-bold tracking-[0.18em] text-gray-500 uppercase border-b border-gray-200 pb-2">
      {children}
    </h2>
  );
}

function SubTitle({ children }: { children: ReactNode }) {
  return <h3 className="font-semibold text-gray-900">{children}</h3>;
}

export default function Page() {
  useEffect(() => {
    document.title = "Resume - Taisei Shiroishi";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans print:bg-white print:text-black p-4 md:p-8">
      <main className="max-w-[210mm] mx-auto bg-white shadow-xl p-8 md:p-12 print:shadow-none print:m-0 print:p-0 print:w-full">
        <header className="pb-6 mb-8 border-b-2 border-gray-800">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8">
            <div className="min-w-0">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                白石 大晴
                <span className="text-base md:text-lg font-normal text-gray-500 ml-3">
                  Taisei Shiroishi
                </span>
              </h1>
              <p className="mt-2 text-sm md:text-base text-gray-600">
                University Student (HCI)
              </p>
            </div>

            <div className="w-full md:w-auto text-left md:text-right text-xs md:text-sm text-gray-700 space-y-1.5 shrink-0">
              <div className="flex items-center md:justify-end gap-2">
                <MapPin className="text-gray-500 w-4 h-4" /> 東京都 葛飾区
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Mail className="text-gray-500 w-4 h-4" />{" "}
                shiroishitaisei1218@gmail.com
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <LinkIcon className="text-gray-500 w-4 h-4" />
                <a
                  href="https://my-portfolio-ruby-delta-87.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  Portfolio Site
                </a>
              </div>

              <div className="flex items-center md:justify-end gap-3 pt-2 md:pt-1">
                <a
                  href="https://x.com/Roil_HCI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-blue-500 transition-colors"
                  title="X / Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="https://www.youtube.com/@Roil_HCI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-red-600 transition-colors"
                  title="YouTube"
                >
                  <Youtube size={18} />
                </a>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-black transition-colors"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-6 bg-gray-800" />
            <h2 className="text-xl font-bold tracking-wide">Profile</h2>
          </div>
          <p className="text-sm md:text-[15px] leading-relaxed text-gray-700 text-justify">
            明治大学 総合数理学部 先端メディアサイエンス学科4年、橋本研究室所属。
            HCIを専攻し、情緒や心地よさといった感性的価値に関心を持つ。
            UnityやNext.js、toio等を用い、プロトタイピングを通じた体験の検証を行っている。
            2026年度より同大学 先端数理科学研究所 博士課程前期へ進学予定。
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 print:grid-cols-12">
          <div className="col-span-1 md:col-span-8 space-y-8 print:col-span-8 flex flex-col">
            <section>
              <SectionTitle>Education</SectionTitle>

              <div className="mt-4 space-y-5">
                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 sm:gap-4">
                    <SubTitle>明治大学 先端数理科学研究所</SubTitle>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      2026.04 予定
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    先端メディアサイエンス専攻 博士課程前期 進学予定
                  </p>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 sm:gap-4">
                    <SubTitle>明治大学 総合数理学部</SubTitle>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      2022.04 - 2026.03 見込
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    先端メディアサイエンス学科 橋本研究室
                  </p>

                  <div className="mt-3 bg-gray-50 border border-gray-100 rounded-lg p-3">
                    <div className="text-[11px] font-bold tracking-widest text-gray-500 uppercase">
                      卒業論文
                    </div>
                    <p className="text-sm text-gray-900 mt-1 leading-snug">
                      IntentLayer：意図の空間配置により対面環境における「察し」のコミュニケーションを支援するMRシステム
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <SectionTitle>Projects</SectionTitle>

              <div className="mt-4 space-y-6">
                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 sm:gap-4">
                    <SubTitle>IntentLayer / 研究プロジェクト</SubTitle>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      2025.06 - Present
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1 font-medium">
                    もっと気軽に意図を共有できたら便利、という発想からの研究
                  </p>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    日々の中で作業中だけど話しかけてほしい、電車で席を譲ってほしいなどと思うことはあっても、口に出すのは難しい。そうした気持ちを、周囲と気軽に共有できれば便利なのではないか、という動機からスタートしたプロジェクト。
                  </p>
                  <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-1">
                    <li>MRおよびWebプロトタイプを用いたコンセプト検証</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 sm:gap-4">
                    <SubTitle>Cube Diary / 個人開発</SubTitle>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      2025.11 - 2025.12
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1 font-medium">
                    思い出を積み上げる積み木のような記憶媒体に
                  </p>
                  <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-1">
                    <li>鑑賞体験として成立するUIの設計</li>
                    <li>
                      3D空間上のキューブとして思い出を可視化するWebアプリ開発
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <div className="mt-auto pt-8">
              {/* 写真エリア：public/portfolio.jpgを表示 */}
              <div className="relative w-32 md:w-40 aspect-[3/4] rounded-lg overflow-hidden shadow-sm border border-gray-100 bg-gray-50">
                <Image
                  src="/photo/portfolio.jpg"
                  alt="Taisei Shiroishi"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-4 space-y-6 print:col-span-4">
            <section className="bg-gray-50 border border-gray-100 rounded-xl p-4 print:bg-white print:border-gray-200">
              <SectionTitle>Implementation</SectionTitle>

              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Meta Questを用いたVR/MRアプリ実装（Unity, C#）</li>
                <li>
                  Webアプリの設計・開発・公開（Next.js, TypeScript, Supabase,
                  Vercel）
                </li>
                <li>toioを用いた小さくてかわいい動きの実装</li>
                <li>Processingによる日常ツールの自作やアート制作</li>
                <li>Blenderによる3Dモデリング・アニメーション・VFX合成</li>
                <li>Git / GitHubを用いたバージョン管理</li>
              </ul>
            </section>

            <section className="bg-gray-50 border border-gray-100 rounded-xl p-4 print:bg-white print:border-gray-200">
              <SectionTitle>Interests</SectionTitle>
              <ul className="mt-4 text-sm text-gray-700 space-y-3">
                <li>
                  <div className="font-semibold text-gray-900">
                    触覚と物質性
                  </div>
                  <span className="text-xs text-gray-600">
                    さわりごこちや質感、物理的な感触から得られる心地よさ
                  </span>
                </li>
                <li>
                  <div className="font-semibold text-gray-900">課題の発見</div>
                  <span className="text-xs text-gray-600">
                    解決策の前に、取り組むべき課題を見つける思考過程
                  </span>
                </li>
                <li>
                  <div className="font-semibold text-gray-900">
                    情緒的な共鳴
                  </div>
                  <span className="text-xs text-gray-600">
                    感情の揺らぎや、人の心が動く瞬間の空気感
                  </span>
                </li>
              </ul>
            </section>

            <section className="bg-gray-50 border border-gray-100 rounded-xl p-4 print:bg-white print:border-gray-200">
              <SectionTitle>Links</SectionTitle>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>
                  <a
                    href="https://my-portfolio-ruby-delta-87.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-2 group"
                  >
                    <LinkIcon className="text-gray-500 group-hover:text-blue-600 w-4 h-4 transition-colors" />
                    <span>Portfolio</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/Roil_HCI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-2 group"
                  >
                    <Twitter className="text-gray-500 group-hover:text-blue-400 w-4 h-4 transition-colors" />
                    <span>X / Twitter</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@Roil_HCI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-2 group"
                  >
                    <Youtube className="text-gray-500 group-hover:text-red-600 w-4 h-4 transition-colors" />
                    <span>YouTube</span>
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <footer className="mt-10 pt-6 border-t text-center text-xs text-gray-400 print:mt-4">
          <p>© 2025 Taisei Shiroishi. Built with React & Tailwind CSS.</p>
        </footer>
      </main>
    </div>
  );
}