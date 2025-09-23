"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Github, Linkedin, Mail, Code, Database, Server, Zap, Target, Users } from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">Thank you for visiting my portfolio! </h1>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <Avatar className="w-48 h-48 mx-auto md:mx-0 mb-6">
                <AvatarImage src="/professional-backend-engineer-portrait.jpg" alt="Profile" />
                <AvatarFallback className="text-4xl bg-blue-100 text-blue-600">BE</AvatarFallback>
              </Avatar>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">About Me</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                業界問わず、様々なクライアント先の基幹システムの開発業務に従事しました。Java、SQL、OutSystems(ローコード)の実務経験が
                あります。個人学習として現在はDjangoを用いた個人開発を行なっております。AIを用いた開発にも興味があり、このポートフォリオもAIを用いて作成しました。
              </p>
              <div className="flex flex-wrap gap-2">
                {["Java", "SQL", "OutSystems"].map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Projects & Experience</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Zap className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">Javaによるシステム再構築プロジェクト</CardTitle>
                </div>
                <CardDescription className="text-base">
                  ２機能,1バッチの実装を担当
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-green-800">
                      Javaの開発手法を習得
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Tech Stack:</strong> Java, Postgres
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Code className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">OutSystemsによるシステム再構築プロジェクト</CardTitle>
                </div>
                <CardDescription className="text-base">
                4機能の作成を基本設計から担当
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg space-y-1">
                    <p className="text-sm font-medium text-green-800">ユーザー目線での基本設計を意識し、無駄な機能を削減</p>
                    <p className="text-sm font-medium text-green-800">OutSystemsの開発手法を習得</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Tech Stack:</strong> OutSystems(Traditional), SQLServer
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">パッケージのカスタマイズ開発プロジェクト</CardTitle>
                </div>
                <CardDescription className="text-base">
                現行ソースのプログラム分析/画面設計（２画面）／帳票設計（２帳票）の基本設計書作成
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-green-800">顧客と調整しながら基本設計書作成</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Tech Stack:</strong> COBOL, Excel, PowerPoint
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Server className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">OutSystemsによるスクラッチ開発プロジェクト</CardTitle>
                </div>
                <CardDescription className="text-base">
                  5機能の開発を担当
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-green-800">低品質の機能の見直し、改善(5機能)</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Tech Stack:</strong> OutSystems(Reactive), Oracle
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* GitHub/Works Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">GitHub & Personal Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Portfolio",
                description: "AIを利用したポートフォリオサイト作成",
                tech: "cursor, v0",
                link: "https://github.com/homi39/portfolio",
              },
              {
                title: "今の気分を絵文字で伝え合うアプリケーション（開発中）",
                description: "チームメンバの気分を共有できるコミュニケーションツール",
                tech: "Django, SQLite, VSCode",
                link: "https://github.com/homi39/telekoko_prj",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    <strong>Tech:</strong> {project.tech}
                  </p>
                  <Button
                    onClick={() => window.open(project.link, '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths & Vision Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Core Strengths</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Code,
                    title: "様々な状況に対応する力",
                    description: "未経験の言語やツールに対しても早期に学習し、キャッチアップできる",
                  },
                  {
                    icon: Target,
                    title: "品質向上、工数削減への貢献",
                    description: "品質向上につながる提案や無駄な作業・機能などについては問題提起するようにしている",
                  },
                  {
                    icon: Database,
                    title: "チームワークを意識した行動",
                    description: "チームメンバーとの情報共有を絶えず行い、チーム内の課題解決のために尽力している",
                  },
                ].map((strength, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                      <strength.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{strength.title}</h3>
                      <p className="text-gray-600">{strength.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Future Vision</h2>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Next Goals</h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                私はエンジニアとして、地域の経済を活性化させ、人が生活し働きやすい社会を実現できるようなサービスに携わり、企画から保守開発まで一貫して貢献できるエンジニアとしてステップアップしていくことを目指しています。
                その目標の根底には、私は日本の良さは地域にあるという思いにあります。自然や伝統文化など、その土地の特徴が集まって日本という国が構成されていると思うからです。しかし2050年までに消滅可能性自治体が全国の４割ほど存在するという統計が出ています。
                そのため、何ができるかを考えたときにエンジニアとして地域の企業や働く人を助けられるようなエンジニアになろうと思いました。
                現在は新しい言語での自己開発や、ITに関する勉強会に出席することでスキルアップを図っています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">Let&apos;s Connect</h2>
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors duration-300"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>
          <p className="text-gray-400">©MH All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
