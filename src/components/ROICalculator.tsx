import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Slider } from './ui/slider';
import { TrendingUp, Clock, DollarSign } from 'lucide-react';

export function ROICalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState([10]);
  const [hourlyRate, setHourlyRate] = useState([100]);

  const weeklyValue = hoursPerWeek[0] * hourlyRate[0];
  const monthlyValue = weeklyValue * 4;
  const yearlyValue = monthlyValue * 12;

  return (
    <Card className="p-8 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 border-2 border-[#2563EB]/20">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2563EB]/10 mb-4">
          <TrendingUp className="w-8 h-8 text-[#2563EB]" />
        </div>
        <h3 className="text-2xl text-gray-900 dark:text-white mb-2">
          Calculate Your ROI
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          See how much time and money you could save with validated ideas
        </p>
      </div>

      <div className="space-y-8">
        {/* Hours Slider */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Weekly research hours
            </label>
            <span className="text-xl text-[#2563EB]">
              {hoursPerWeek[0]} hrs
            </span>
          </div>
          <Slider
            value={hoursPerWeek}
            onValueChange={setHoursPerWeek}
            min={1}
            max={40}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-500">1 hr</span>
            <span className="text-xs text-gray-500">40 hrs</span>
          </div>
        </div>

        {/* Hourly Rate Slider */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Your hourly rate
            </label>
            <span className="text-xl text-[#10B981]">
              ${hourlyRate[0]}
            </span>
          </div>
          <Slider
            value={hourlyRate}
            onValueChange={setHourlyRate}
            min={25}
            max={500}
            step={25}
            className="w-full"
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-500">$25</span>
            <span className="text-xs text-gray-500">$500</span>
          </div>
        </div>

        {/* Results */}
        <motion.div
          key={`${hoursPerWeek}-${hourlyRate}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Weekly</p>
            <motion.p
              key={weeklyValue}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl text-[#2563EB]"
            >
              ${weeklyValue.toLocaleString()}
            </motion.p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Monthly</p>
            <motion.p
              key={monthlyValue}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl text-[#10B981]"
            >
              ${monthlyValue.toLocaleString()}
            </motion.p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Yearly</p>
            <motion.p
              key={yearlyValue}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-[#2563EB]"
            >
              ${yearlyValue.toLocaleString()}
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg p-4 text-center"
        >
          <p className="text-sm text-gray-900 dark:text-white">
            💡 Newsletter saves you <span className="font-bold text-[#10B981]">{hoursPerWeek[0]} hours/week</span> on market research
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
            That's <span className="font-bold">${yearlyValue.toLocaleString()}</span> worth of value per year, completely free!
          </p>
        </motion.div>
      </div>
    </Card>
  );
}
