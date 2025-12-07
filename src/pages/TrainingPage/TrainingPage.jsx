import  { useState , useMemo} from 'react';
import Header from '../../components/Header/Header';
import WeekNav from '../../components/WeekNav/WeekNav';
import SportTabs from '../../components/SportTabs/SportTabs';
import TrainingList from '../../components/TrainingList/TrainingList';
import './TrainingPage.css';
import WeekNavElement from '../../components/WeekNavElement/WeekNavElement';

const TrainingPage = () => {
  const [selectedSport, setSelectedSport] = useState('Football');

  const sports =  ['All sports' ,'Football', 'Basketball', 'Handball'];
  const sportTypes = ['Tactical', 'Fitness', 'Technical'];

  const trainings = [
    {
      id: 1,
      title: 'Tactical Training',
      team: 'First Team',
      time: '10:00',
      coach: 'John Anderson',
      location: 'Training Ground 1',
      sport: 'Football',
      type: 'Tactical'
    },
    {
      id: 2,
      title: 'Shooting Practice',
      team: 'First Team',
      time: '14:00',
      coach: 'Mike Johnson',
      location: 'Indoor Court',
      sport: 'Basketball',
      type: 'Technical'
    },
    {
      id: 3,
      title: 'Defensive Drills',
      team: 'Second Team',
      time: '16:00',
      coach: 'Sarah Williams',
      location: 'Training Ground 2',
      sport: 'Handball',
      type: 'Technical'
    },
     {
      id: 4,
      title: 'Fitness Session',
      team: 'Frist Team',
      time: '15:00',
      coach: 'John Anderson',
      location: 'Gym',
      sport: 'Football',
      type: 'Fitness'
    }
  ];


   // حساب إحصائيات التدريب بشكل صحيح
  const trainingStats = useMemo(() => {
    const stats = {
      Tactical: 0,
      Fitness: 0,
      Technical: 0,
      total: trainings.length // إجمالي عدد التدريبات
    };

    // حساب عدد كل نوع تدريب
    trainings.forEach(training => {
      if (training.type === 'Tactical') {
        stats.Tactical++;
      } else if (training.type === 'Fitness') {
        stats.Fitness++;
      } else if (training.type === 'Technical') {
        stats.Technical++;
      }
    });

    return stats;
  }, [trainings]);
  

  const filteredTrainings = trainings.filter(training => {
    const sportMatch = selectedSport === 'All sports' || training.sport === selectedSport;
    return sportMatch;
  });


  // دالة عرض التفاصيل
  const handleViewDetails = (trainingId) => {
    alert(`Viewing details for training ID: ${trainingId}`);
    // يمكنك إضافة منطق التنقل إلى صفحة التفاصيل هنا
  };

  return (
    <div className="training-page">
      <Header />
      
      <div className="training-page-content">
        <WeekNav trainingStats={trainingStats} />

        
        <SportTabs 
          sports={sports} 
          selectedSport={selectedSport} 
          onSelectSport={setSelectedSport} 
        />
        
        {/* <DateDisplay date="Friday, October 31, 2025" /> */}
        
        <TrainingList 
          trainings={filteredTrainings} 
          onViewDetails={handleViewDetails}
        />
        
        
        

        
      </div>
    </div>
  );
};

export default TrainingPage;