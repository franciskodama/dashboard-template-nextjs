import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

export default async function ChartPage() {
  return (
    <Card className="relative">
      <CardHeader className="sm:mb-12">
        <CardTitle className="flex justify-between items-center gap-2">
          <p>Charts</p>
        </CardTitle>
        <CardDescription>Visualize your budget</CardDescription>
      </CardHeader>
      <CardContent>
        <>
          <div className="flex flex-col w-full h-[32em] justify-center items-center">
            Charts! But nothing here! Xuuuupaaaa...
          </div>
        </>
      </CardContent>
    </Card>
  );
}
