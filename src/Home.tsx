import { ArrowRight, CheckCircle, Globe, MapPin, Navigation, Play, Shield, Star, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";


export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen ">
            <header className="px-4 lg:px-6 h-16 flex items-center border-b">
                <Link className="flex items-center justify-center" to="#">
                    <MapPin className="h-6 w-6 text-primary" />
                    <span className="ml-2 text-xl font-bold">MapFlow</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="#features">
                        Features
                    </Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="#pricing">
                        Pricing
                    </Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/mapView">
                        mapView
                    </Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" to="/map">
                        map
                    </Link>
                </nav>
                <div className="ml-4 flex gap-2">
                    <Button variant="ghost" size="sm">
                        Sign In
                    </Button>
                    <Button size="sm">Get Started</Button>
                </div>
            </header>

            <main className="flex-1 ">
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_550px]">
                            <div className="flex flex-col justify-center space-y-4">
                                <div className="space-y-2">
                                    <Badge variant="secondary" className="w-fit">
                                        <Zap className="w-3 h-3 mr-1" />
                                        New: Real-time tracking
                                    </Badge>
                                    <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                                        Navigate the World with <span className="text-primary">Precision</span>
                                    </h1>
                                    <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                        Advanced mapping solutions for businesses and developers. Create, customize, and deploy interactive
                                        maps with our powerful API and intuitive tools.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                                    <Button size="lg" className="gap-2">
                                        Start Free Trial
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                    <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                                        <Play className="w-4 h-4" />
                                        Watch Demo
                                    </Button>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        No credit card required
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        14-day free trial
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="relative">
                                    <img
                                        src="/placeholder.svg?height=400&width=500"
                                        width="500"
                                        height="400"
                                        alt="Interactive Map Dashboard"
                                        className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-2xl"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-4 md:grid-cols-3 lg:gap-8">
                            <div className="flex flex-col items-center space-y-2 text-center">
                                <div className="text-3xl font-bold text-primary">10M+</div>
                                <div className="text-sm text-muted-foreground">API Calls Daily</div>
                            </div>
                            <div className="flex flex-col items-center space-y-2 text-center">
                                <div className="text-3xl font-bold text-primary">150+</div>
                                <div className="text-sm text-muted-foreground">Countries Covered</div>
                            </div>
                            <div className="flex flex-col items-center space-y-2 text-center">
                                <div className="text-3xl font-bold text-primary">99.9%</div>
                                <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="features" className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <Badge variant="secondary">Features</Badge>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything you need for mapping</h2>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    From simple location services to complex geospatial analysis, our platform provides all the tools you
                                    need to build location-aware applications.
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
                            <Card className="relative overflow-hidden">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                        <Navigation className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle>Real-time Navigation</CardTitle>
                                    <CardDescription>
                                        Turn-by-turn directions with live traffic updates and route optimization.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Live traffic data
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Multiple route options
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Voice guidance
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                        <Globe className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle>Global Coverage</CardTitle>
                                    <CardDescription>Comprehensive mapping data covering every corner of the globe.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Satellite imagery
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Street-level data
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            Regular updates
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                        <Shield className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle>Enterprise Security</CardTitle>
                                    <CardDescription>Bank-level security with SOC 2 compliance and data encryption.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            End-to-end encryption
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            SOC 2 compliant
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            GDPR ready
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <Badge variant="secondary">Testimonials</Badge>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Trusted by developers worldwide</h2>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                            ))}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-4">
                                        "MapFlow's API is incredibly reliable and fast. We've built our entire logistics platform on it and
                                        couldn't be happier."
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Users className="w-4 h-4 text-primary" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm">Sarah Chen</div>
                                            <div className="text-xs text-muted-foreground">CTO, LogiTech</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                            ))}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-4">
                                        "The real-time features and global coverage make MapFlow perfect for our international delivery
                                        service."
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Users className="w-4 h-4 text-primary" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm">Marcus Johnson</div>
                                            <div className="text-xs text-muted-foreground">Lead Developer, FastShip</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                            ))}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-4">
                                        "Easy integration and excellent documentation. Our team was up and running in just a few hours."
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Users className="w-4 h-4 text-primary" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm">Elena Rodriguez</div>
                                            <div className="text-xs text-muted-foreground">Product Manager, TravelApp</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 border-t">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ready to start mapping?</h2>
                                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    Join thousands of developers who trust MapFlow for their location-based applications.
                                </p>
                            </div>
                            <div className="w-full max-w-sm space-y-2">
                                <form className="flex gap-2">
                                    <Input type="email" placeholder="Enter your email" className="flex-1" />
                                    <Button type="submit">Get Started</Button>
                                </form>
                                <p className="text-xs text-muted-foreground">Start your free trial today. No credit card required.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-muted-foreground">© 2024 MapFlow. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4" to="#">
                        Terms of Service
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4" to="#">
                        Privacy Policy
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4" to="#">
                        API Documentation
                    </Link>
                </nav>
            </footer>
        </div>
    )
}
