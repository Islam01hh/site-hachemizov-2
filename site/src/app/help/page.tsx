import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function HelpPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-headline">Справка и поддержка</h1>
          <p className="text-lg text-muted-foreground">Ответы на часто задаваемые вопросы и руководство по сайту.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Часто задаваемые вопросы</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Как пользоваться поиском?</AccordionTrigger>
                <AccordionContent>
                  Используйте строку поиска на странице "Места", чтобы найти конкретную достопримечательность по названию или категории.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Как забронировать отель?</AccordionTrigger>
                <AccordionContent>
                  Перейдите в раздел "Отели", выберите понравившийся вариант и нажмите кнопку бронирования для перехода на сайт партнера.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Админ-панель для чего?</AccordionTrigger>
                <AccordionContent>
                  Админ-панель предназначена для модераторов сайта для добавления новых мест, редактирования описаний и управления контентом через Firebase.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Инструкция</h2>
          <div className="grid gap-4">
            <div className="p-4 border rounded-lg bg-card">
              <h3 className="font-bold mb-2">1. Выбор направления</h3>
              <p className="text-sm text-muted-foreground">Изучите раздел "ТОП мест" на главной странице или перейдите в полный каталог.</p>
            </div>
            <div className="p-4 border rounded-lg bg-card">
              <h3 className="font-bold mb-2">2. Составление маршрута</h3>
              <p className="text-sm text-muted-foreground">В разделе "Маршруты" вы найдете готовые планы поездок от 1 до 7 дней.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
