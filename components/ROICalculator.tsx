import React, { useState, useEffect } from 'react';

const ROICalculator: React.FC = () => {
    const [employees, setEmployees] = useState(50);
    const [salary, setSalary] = useState(80000);
    const [hoursSaved, setHoursSaved] = useState(5);
    const [annualSavings, setAnnualSavings] = useState(0);

    useEffect(() => {
        const hourlyRate = salary / (52 * 40);
        const totalAnnualSavings = hourlyRate * hoursSaved * 52 * employees;
        setAnnualSavings(totalAnnualSavings);
    }, [employees, salary, hoursSaved]);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('open-contact-modal'));
    };

    return (
        <section id="roi" className="py-20 bg-gray-900 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Calculate Your Potential ROI</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">Use our simple calculator to estimate the annual savings AIONUS AI automation could bring to your organization.</p>
                </div>

                <div className="max-w-4xl mx-auto bg-gray-800/50 border border-gray-700 rounded-2xl p-8 shadow-2xl shadow-indigo-900/20">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <div className="space-y-8">
                            <div>
                                <label htmlFor="employees" className="block text-sm font-medium text-gray-300 mb-1">Number of Employees</label>
                                <input type="range" id="employees" name="employees" min="1" max="1000" value={employees} onChange={(e) => setEmployees(parseInt(e.target.value, 10))} className="w-full h-2 rounded-lg appearance-none cursor-pointer range-slider" />
                                <p className="text-center font-semibold text-white mt-2">{employees}</p>
                            </div>
                            <div>
                                <label htmlFor="salary" className="block text-sm font-medium text-gray-300 mb-1">Average Annual Salary</label>
                                <input type="range" id="salary" name="salary" min="20000" max="200000" step="1000" value={salary} onChange={(e) => setSalary(parseInt(e.target.value, 10))} className="w-full h-2 rounded-lg appearance-none cursor-pointer range-slider" />
                                <p className="text-center font-semibold text-white mt-2">{formatCurrency(salary)}</p>
                            </div>
                            <div>
                                <label htmlFor="hoursSaved" className="block text-sm font-medium text-gray-300 mb-1">Weekly Hours Saved per Employee via Automation</label>
                                <input type="range" id="hoursSaved" name="hoursSaved" min="1" max="40" value={hoursSaved} onChange={(e) => setHoursSaved(parseInt(e.target.value, 10))} className="w-full h-2 rounded-lg appearance-none cursor-pointer range-slider" />
                                <p className="text-center font-semibold text-white mt-2">{hoursSaved} hours</p>
                            </div>
                        </div>

                        <div className="text-center bg-gray-900/30 p-8 rounded-lg border border-gray-700/50">
                            <h3 className="text-lg font-medium text-gray-300">Estimated Annual Savings</h3>
                            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-cyan-400 my-4">{formatCurrency(annualSavings)}</p>
                            <p className="text-gray-400 text-sm mb-6">This represents significant productivity gains that can be reinvested into growth and innovation.</p>
                            <a href="#contact" onClick={handleContactClick} data-magnetic="true" className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-full text-base transition-all duration-300 transform hover:scale-105 inline-block hover:shadow-lg hover:shadow-indigo-500/40">
                                Get a Custom Quote
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ROICalculator;