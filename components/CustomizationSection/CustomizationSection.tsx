'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CustomizationSection.module.css';

// Cloth varieties with prices
const clothVarieties = [
    { id: 'premium-cotton', name: 'Premium Cotton Cloth', pricePerMeter: 150 },
    { id: 'organic-cotton', name: 'Organic Cotton Cloth', pricePerMeter: 200 },
    { id: 'luxury-cotton', name: 'Luxury Cotton Cloth', pricePerMeter: 250 },
];

// Cotton types with prices per kg
const cottonTypes = [
    { id: 'white-2', name: 'White-2 Cotton', pricePerKg: 180 },
    { id: 'black', name: 'Black Cotton', pricePerKg: 200 },
];

// Predefined sizes
const predefinedSizes = [
    { id: 'single', name: 'Single', width: 36, length: 72 },
    { id: 'double', name: 'Double', width: 48, length: 72 },
    { id: 'queen', name: 'Queen', width: 60, length: 78 },
    { id: 'king', name: 'King', width: 72, length: 78 },
];

// Calculation functions
function getMattressQuote(width: number, length: number) {
    const areaSqFt = (width * length) / 144;

    // Dynamic labour calculation
    let rawLabour = (areaSqFt * 37) - 175;
    let finalLabour = (rawLabour % 100 < 50)
        ? Math.floor(rawLabour / 100) * 100
        : Math.ceil(rawLabour / 100) * 100;

    // Dynamic cloth calculation
    let rawCloth = (areaSqFt * 0.26) - 0.75;
    let finalCloth = Math.round(rawCloth * 2) / 2;

    return {
        labourCost: finalLabour,
        clothRequired: finalCloth,
    };
}

// Calculate recommended weight based on size
function getRecommendedWeight(width: number, length: number): number {
    const areaSqFt = (width * length) / 144;
    // Approximate 1.5 kg per sq ft
    return Math.round(areaSqFt * 1.5);
}

export default function CustomizationSection() {
    const [step, setStep] = useState(1);
    
    // Core selections
    const [selectedSize, setSelectedSize] = useState<any>(null);
    const [selectedCloth, setSelectedCloth] = useState<any>(null);
    const [selectedCotton, setSelectedCotton] = useState<any>(null);
    const [cottonWeight, setCottonWeight] = useState(0);

    // Custom Data States
    const [customWidth, setCustomWidth] = useState('');
    const [customLength, setCustomLength] = useState('');
    const [customWeightValue, setCustomWeightValue] = useState('');
    const [isCustomWeight, setIsCustomWeight] = useState(false);

    // Modal States
    const [isSizeModalOpen, setIsSizeModalOpen] = useState(false);
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);

    const totalSteps = 5;

    // Get current dimensions
    const getCurrentDimensions = () => {
        if (selectedSize?.id === 'custom') {
            return { width: Number(customWidth), length: Number(customLength) };
        }
        return { width: selectedSize?.width || 0, length: selectedSize?.length || 0 };
    };

    // Calculate totals
    const calculateTotals = () => {
        const { width, length } = getCurrentDimensions();
        if (!width || !length || !selectedCloth || !selectedCotton || !cottonWeight) {
            return { clothCost: 0, cottonCost: 0, labourCost: 0, total: 0, clothRequired: 0 };
        }

        const quote = getMattressQuote(width, length);
        const clothCost = quote.clothRequired * selectedCloth.pricePerMeter;
        const cottonCost = cottonWeight * selectedCotton.pricePerKg;
        const labourCost = quote.labourCost;
        const total = clothCost + cottonCost + labourCost;

        return {
            clothCost,
            cottonCost,
            labourCost,
            total,
            clothRequired: quote.clothRequired,
        };
    };

    const handleAutoAdvance = (nextStep: number) => {
        setTimeout(() => {
            setStep(nextStep);
        }, 150); // 150ms delay makes it feel fast but provides visual feedback
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleReset = () => {
        setStep(1);
        setSelectedSize(null);
        setCustomWidth('');
        setCustomLength('');
        setSelectedCloth(null);
        setSelectedCotton(null);
        setCottonWeight(0);
        setCustomWeightValue('');
        setIsCustomWeight(false);
    };

    const recommendedWeight = getCurrentDimensions().width && getCurrentDimensions().length
        ? getRecommendedWeight(getCurrentDimensions().width, getCurrentDimensions().length)
        : 0;
    const lightWeight = Math.round(recommendedWeight * 0.8);
    const heavyWeight = Math.round(recommendedWeight * 1.2);

    const isCustomWeightSelected = isCustomWeight && cottonWeight > 0
        && cottonWeight !== recommendedWeight
        && cottonWeight !== lightWeight
        && cottonWeight !== heavyWeight;

    return (
        <section id="customize" className={styles.section}>
            <div className={styles.container}>
                {/* Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Custom Cotton Bed Designer</h2>
                    <p className={styles.subtitle}>
                        Design your perfect cotton bed in just a few steps. Choose size, cloth, cotton type, and weight.
                    </p>
                </motion.div>

                {/* Progress Bar (Clickable for backward navigation) */}
                <div className={styles.progressBar}>
                    {[1, 2, 3, 4, 5].map((s) => {
                        const isCompleted = s < step;
                        const isActive = s === step;
                        
                        return (
                            <div 
                                key={s} 
                                className={`${styles.progressStep} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}
                                onClick={() => {
                                    if (isCompleted) {
                                        setStep(s);
                                    }
                                }}
                            >
                                <div className={styles.progressCircle}>{s}</div>
                                <span className={styles.progressLabel}>
                                    {s === 1 && 'Size'}
                                    {s === 2 && 'Cloth'}
                                    {s === 3 && 'Cotton'}
                                    {s === 4 && 'Weight'}
                                    {s === 5 && 'Summary'}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Configurator */}
                <div className={styles.configurator}>
                    <AnimatePresence mode="wait">
                        {/* Step 1: Size Selection */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className={styles.stepContent}
                            >
                                <h3 className={styles.stepTitle}>Select Bed Size</h3>
                                <div className={styles.optionsGrid}>
                                    {predefinedSizes.map((size) => (
                                        <button
                                            key={size.id}
                                            className={`${styles.optionCard} ${selectedSize?.id === size.id ? styles.selected : ''}`}
                                            onClick={() => {
                                                setSelectedSize(size);
                                                handleAutoAdvance(2);
                                            }}
                                        >
                                            <span className={styles.optionName}>{size.name}</span>
                                            <span className={styles.optionDimensions}>{size.width}&quot; × {size.length}&quot;</span>
                                        </button>
                                    ))}
                                    <button
                                        className={`${styles.optionCard} ${selectedSize?.id === 'custom' ? styles.selected : ''}`}
                                        onClick={() => setIsSizeModalOpen(true)}
                                    >
                                        <span className={styles.optionName}>Custom Size</span>
                                        <span className={styles.optionDimensions}>
                                            {selectedSize?.id === 'custom' && customWidth && customLength 
                                                ? `${customWidth}" × ${customLength}"` 
                                                : 'Your dimensions'}
                                        </span>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Cloth Variety */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className={styles.stepContent}
                            >
                                <h3 className={styles.stepTitle}>Choose Cloth Variety</h3>
                                <div className={styles.optionsGrid}>
                                    {clothVarieties.map((cloth) => (
                                        <button
                                            key={cloth.id}
                                            className={`${styles.optionCard} ${selectedCloth?.id === cloth.id ? styles.selected : ''}`}
                                            onClick={() => {
                                                setSelectedCloth(cloth);
                                                handleAutoAdvance(3);
                                            }}
                                        >
                                            <span className={styles.optionName}>{cloth.name}</span>
                                            <span className={styles.optionPrice}>₹{cloth.pricePerMeter}/meter</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Cotton Type */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className={styles.stepContent}
                            >
                                <h3 className={styles.stepTitle}>Select Cotton Type</h3>
                                <div className={styles.optionsGrid}>
                                    {cottonTypes.map((cotton) => (
                                        <button
                                            key={cotton.id}
                                            className={`${styles.optionCard} ${selectedCotton?.id === cotton.id ? styles.selected : ''}`}
                                            onClick={() => {
                                                setSelectedCotton(cotton);
                                                if (cottonWeight === 0 && getCurrentDimensions().width) {
                                                    const rec = getRecommendedWeight(getCurrentDimensions().width, getCurrentDimensions().length);
                                                    setCottonWeight(rec);
                                                }
                                                handleAutoAdvance(4);
                                            }}
                                        >
                                            <span className={styles.optionName}>{cotton.name}</span>
                                            <span className={styles.optionPrice}>₹{cotton.pricePerKg}/kg</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4: Weight Selection */}
                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className={styles.stepContent}
                            >
                                <h3 className={styles.stepTitle}>Select Cotton Weight</h3>
                                <div className={styles.weightInfo}>
                                    <span className={styles.weightInfoLabel}>Recommended:</span>
                                    <span className={styles.weightInfoValue}>
                                        {recommendedWeight} kg
                                    </span>
                                </div>
                                <div className={styles.optionsGrid}>
                                    <button
                                        className={`${styles.optionCard} ${cottonWeight === recommendedWeight && !isCustomWeight ? styles.selected : ''}`}
                                        onClick={() => {
                                            setCottonWeight(recommendedWeight);
                                            setIsCustomWeight(false);
                                            handleAutoAdvance(5);
                                        }}
                                    >
                                        <span className={styles.optionName}>Recommended</span>
                                        <span className={styles.optionWeight}>{recommendedWeight} kg</span>
                                        <span className={styles.optionBadge}>✓ Suggested</span>
                                    </button>

                                    <button
                                        className={`${styles.optionCard} ${cottonWeight === lightWeight && !isCustomWeight ? styles.selected : ''}`}
                                        onClick={() => {
                                            setCottonWeight(lightWeight);
                                            setIsCustomWeight(false);
                                            handleAutoAdvance(5);
                                        }}
                                    >
                                        <span className={styles.optionName}>Light</span>
                                        <span className={styles.optionWeight}>{lightWeight} kg</span>
                                        <span className={styles.optionDescription}>Softer feel</span>
                                    </button>

                                    <button
                                        className={`${styles.optionCard} ${cottonWeight === heavyWeight && !isCustomWeight ? styles.selected : ''}`}
                                        onClick={() => {
                                            setCottonWeight(heavyWeight);
                                            setIsCustomWeight(false);
                                            handleAutoAdvance(5);
                                        }}
                                    >
                                        <span className={styles.optionName}>Heavy</span>
                                        <span className={styles.optionWeight}>{heavyWeight} kg</span>
                                        <span className={styles.optionDescription}>Firmer support</span>
                                    </button>

                                    <button
                                        className={`${styles.optionCard} ${isCustomWeightSelected ? styles.selected : ''}`}
                                        onClick={() => setIsWeightModalOpen(true)}
                                    >
                                        <span className={styles.optionName}>Custom</span>
                                        <span className={styles.optionWeight}>
                                            {isCustomWeightSelected ? `${cottonWeight} kg` : '—'}
                                        </span>
                                        <span className={styles.optionDescription}>Exact weight</span>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 5: Summary */}
                        {step === 5 && (
                            <motion.div
                                key="step5"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className={styles.stepContent}
                            >
                                <h3 className={styles.stepTitle}>Order Summary</h3>
                                <div className={styles.summary}>
                                    <div className={styles.summaryCard}>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Size:</span>
                                            <span className={styles.summaryValue}>
                                                {selectedSize?.name} ({getCurrentDimensions().width}&quot; × {getCurrentDimensions().length}&quot;)
                                            </span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cloth Variety:</span>
                                            <span className={styles.summaryValue}>{selectedCloth?.name}</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cloth Required:</span>
                                            <span className={styles.summaryValue}>{calculateTotals().clothRequired} meters</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cloth Cost:</span>
                                            <span className={styles.summaryValue}>₹{calculateTotals().clothCost.toLocaleString()}</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cotton Type:</span>
                                            <span className={styles.summaryValue}>{selectedCotton?.name}</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cotton Weight:</span>
                                            <span className={styles.summaryValue}>{cottonWeight} kg</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Cotton Cost:</span>
                                            <span className={styles.summaryValue}>₹{calculateTotals().cottonCost.toLocaleString()}</span>
                                        </div>
                                        <div className={styles.summaryRow}>
                                            <span className={styles.summaryLabel}>Labour Cost:</span>
                                            <span className={styles.summaryValue}>₹{calculateTotals().labourCost.toLocaleString()}</span>
                                        </div>
                                        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                                            <span className={styles.summaryLabel}>Total Price:</span>
                                            <span className={styles.summaryTotal}>₹{calculateTotals().total.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <button className={styles.submitButton}>Request Quote</button>
                                    <button className={styles.resetButton} onClick={handleReset}>Start Over</button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Left Navigation Buttons (Back only) */}
                {step < 5 && step > 1 && (
                    <div className={styles.navigation}>
                        <button className={styles.btnSecondary} onClick={handleBack} style={{ maxWidth: '200px' }}>
                            ← Back
                        </button>
                    </div>
                )}
            </div>

            {/* Custom Size Modal */}
            <AnimatePresence>
                {isSizeModalOpen && (
                    <motion.div 
                        className={styles.modalOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div 
                            className={styles.modalContent}
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                        >
                            <h3 className={styles.modalTitle}>Custom Size</h3>
                            <p className={styles.modalDesc}>Enter exact dimensions in inches.</p>
                            
                            <div className={styles.modalInputGroup}>
                                <div className={styles.inputGroup}>
                                    <label>Width</label>
                                    <input
                                        type="number"
                                        value={customWidth}
                                        onChange={(e) => setCustomWidth(e.target.value)}
                                        placeholder="e.g., 55"
                                        className={styles.input}
                                        autoFocus
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Length</label>
                                    <input
                                        type="number"
                                        value={customLength}
                                        onChange={(e) => setCustomLength(e.target.value)}
                                        placeholder="e.g., 75"
                                        className={styles.input}
                                    />
                                </div>
                            </div>

                            <div className={styles.modalActions}>
                                <button 
                                    className={styles.modalBtnCancel}
                                    onClick={() => setIsSizeModalOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button 
                                    className={styles.modalBtnSave}
                                    disabled={!customWidth || !customLength || Number(customWidth) <= 0 || Number(customLength) <= 0}
                                    onClick={() => {
                                        setIsSizeModalOpen(false);
                                        setSelectedSize({ id: 'custom', name: 'Custom Size' });
                                        handleAutoAdvance(2);
                                    }}
                                >
                                    Save & Continue
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Custom Weight Modal */}
            <AnimatePresence>
                {isWeightModalOpen && (
                    <motion.div 
                        className={styles.modalOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div 
                            className={styles.modalContent}
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                        >
                            <h3 className={styles.modalTitle}>Custom Weight</h3>
                            <p className={styles.modalDesc}>Enter exact cotton weight in kg.</p>
                            
                            <div className={styles.modalInputGroup}>
                                <div className={styles.inputGroup}>
                                    <label>Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={customWeightValue}
                                        onChange={(e) => setCustomWeightValue(e.target.value)}
                                        placeholder="e.g., 25"
                                        className={styles.input}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <div className={styles.modalActions}>
                                <button 
                                    className={styles.modalBtnCancel}
                                    onClick={() => setIsWeightModalOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button 
                                    className={styles.modalBtnSave}
                                    disabled={!customWeightValue || Number(customWeightValue) <= 0}
                                    onClick={() => {
                                        setIsWeightModalOpen(false);
                                        setIsCustomWeight(true);
                                        setCottonWeight(Number(customWeightValue));
                                        handleAutoAdvance(5);
                                    }}
                                >
                                    Save & Continue
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
