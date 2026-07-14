export const organData = [
  {
    id: "head",
    stats: {
      healthy: {
        oxygenLevel: "98%",
        bloodFlow: "100% (Optimal)",
        toxins: "None",
        tissueHealth: "Excellent"
      },
      smoker: {
        oxygenLevel: "88%",
        bloodFlow: "65% (Severely Constricted)",
        toxins: "High (Nicotine, Carbon Monoxide)",
        tissueHealth: "Degraded Neural Plasticity"
      }
    },
    en: {
      name: "Brain / Head",
      displayName: "Cerebral Cortex & Nervous System",
      description: "The control center of the body. Smoking has immediate chemical effects on brain neurotransmitters and long-term structural impacts.",
      function: "Coordinates sensory processing, decision making, motor control, and psychological regulation through complex neural pathways.",
      smokingEffects: "Nicotine reaches the brain in 7-10 seconds, binding to nicotinic acetylcholine receptors and artificially releasing dopamine. This leads to immediate vasoconstriction (narrowing of blood vessels), reducing oxygen delivery, and causing physical dependency.",
      diseases: [
        "Stroke (ischemic and hemorrhagic due to arterial clogging)",
        "Cognitive decline and accelerated brain aging",
        "Aneurysm (weakened blood vessel walls prone to rupture)",
        "Sleep disorders and chronic anxiety cycles"
      ]
    },
    id_local: {
      name: "Otak / Kepala",
      displayName: "Korteks Serebral & Sistem Saraf",
      description: "Pusat kendali tubuh. Merokok memiliki efek kimia langsung pada neurotransmitter otak dan dampak struktural jangka panjang.",
      function: "Mengoordinasikan pemrosesan sensorik, pengambilan keputusan, kontrol motorik, dan regulasi psikologis melalui jalur saraf yang kompleks.",
      smokingEffects: "Nikotin mencapai otak dalam 7-10 detik, berikatan dengan reseptor asetilkolin nikotinik dan melepaskan dopamin secara buatan. Hal ini menyebabkan vasokonstriksi (penyempitan pembuluh darah) segera, mengurangi pengiriman oksigen, dan menyebabkan ketergantungan fisik.",
      diseases: [
        "Stroke (iskemik dan hemoragik akibat penyumbatan arteri)",
        "Penurunan kognitif dan penuaan dini pada sel otak",
        "Aneurisma (pelebaran dinding pembuluh darah yang rentan pecah)",
        "Gangguan tidur dan siklus kecemasan kronis"
      ]
    }
  },
  {
    id: "mouth",
    stats: {
      healthy: {
        mucosaStatus: "Pink & Hydrated",
        bacterialBalance: "Balanced",
        toothEnamel: "Intact",
        tasteSensitivity: "100%"
      },
      smoker: {
        mucosaStatus: "Chronically Inflamed / Tar Stained",
        bacterialBalance: "Pathogenic Overgrowth",
        toothEnamel: "Eroded & Discolored",
        tasteSensitivity: "30% (Dulled)"
      }
    },
    en: {
      name: "Mouth / Oral Cavity",
      displayName: "Oral Cavity & Vocal Tracks",
      description: "The primary entry point for cigarette smoke, directly exposing tissues to high temperatures and highly concentrated toxic compounds.",
      function: "First stage of digestion, articulation of speech, and secondary airway. Lined with sensitive mucosal membranes.",
      smokingEffects: "Tar and hot toxic gas destroy taste buds, damage oral mucosa, dry out salivary glands (causing chronic bad breath), and stain teeth. It compromises the oral microbiome, fostering destructive bacteria.",
      diseases: [
        "Oral Cancer (tongue, gums, and inner cheek mucosa)",
        "Periodontitis (severe gum disease leading to tooth loss)",
        "Leukoplakia (white pre-cancerous lesions)",
        "Loss of taste and chronic halitosis"
      ]
    },
    id_local: {
      name: "Mulut / Rongga Mulut",
      displayName: "Rongga Mulut & Pita Suara",
      description: "Pintu masuk utama asap rokok, yang secara langsung memaparkan jaringan sensitif terhadap suhu tinggi dan senyawa racun yang sangat pekat.",
      function: "Tahap pertama pencernaan, artikulasi bicara, dan saluran napas sekunder. Dilapisi oleh selaput lendir yang sensitif.",
      smokingEffects: "Tar dan gas beracun yang panas merusak kuncup pengecap rasa, merusak mukosa mulut, mengeringkan kelenjar air liur (memicu bau mulut kronis), dan menodai gigi. Ini mengganggu keseimbangan mikrobioma mulut, menyuburkan bakteri berbahaya.",
      diseases: [
        "Kanker Mulut (lidah, gusi, dan mukosa pipi bagian dalam)",
        "Periodontitis (penyakit gusi parah yang memicu hilangnya gigi)",
        "Leukoplakia (lesi pra-kanker berwarna putih)",
        "Kehilangan indra pengecap dan bau mulut kronis"
      ]
    }
  },
  {
    id: "throat",
    stats: {
      healthy: {
        ciliaActivity: "Active (100% clearing)",
        vocalCordHealth: "Flexible & Clean",
        inflammationIndex: "Low (Normal)",
        airwayResistance: "Minimal"
      },
      smoker: {
        ciliaActivity: "Paralyzed / Destroyed",
        vocalCordHealth: "Thickened & Scarred",
        inflammationIndex: "Critical (Chronic)",
        airwayResistance: "Elevated (Tightness)"
      }
    },
    en: {
      name: "Throat / Larynx & Pharynx",
      displayName: "Pharynx & Laryngeal Tract",
      description: "The anatomical bridge that channels toxic hot gases down into the respiratory system. It houses the vocal cords.",
      function: "Directs air to the lungs and food to the esophagus; facilitates vocalization through the vibration of vocal cords.",
      smokingEffects: "Hot chemicals paralyze the tiny cilia lining the throat, allowing soot, tar, and chemical irritants to stick to the throat lining. Chronic irritation leads to inflammation and structural changes in vocal tissues.",
      diseases: [
        "Laryngeal Cancer (cancer of the vocal cords)",
        "Chronic Pharyngitis (persistent sore throat)",
        "Laryngitis (causing the characteristic 'smoker's hoarse voice')",
        "Cilia paralysis (impairing natural clearance of mucus and debris)"
      ]
    },
    id_local: {
      name: "Tenggorokan / Laring & Faring",
      displayName: "Faring & Saluran Laring",
      description: "Jembatan anatomi yang menyalurkan gas panas beracun ke dalam sistem pernapasan. Di sinilah pita suara berada.",
      function: "Mengarahkan udara ke paru-paru dan makanan ke kerongkongan; memfasilitasi vokalisasi melalui getaran pita suara.",
      smokingEffects: "Bahan kimia panas melumpuhkan silia (rambut halus) yang melapisi tenggorokan, memungkinkan jelaga, tar, dan iritan kimia menempel pada dinding tenggorokan. Iritasi kronis memicu peradangan dan perubahan struktural pita suara.",
      diseases: [
        "Kanker Laring (kanker pada pita suara)",
        "Faringitis Kronis (sakit tenggorokan terus-menerus)",
        "Laringitis (memicu suara serak khas perokok)",
        "Kelumpuhan silia (menghambat pembersihan lendir dan kotoran secara alami)"
      ]
    }
  },
  {
    id: "healthy-lung",
    stats: {
      healthy: {
        lungCapacity: "4.8 - 6.0 Liters",
        alveoliStatus: "Fully Elastic & Clear",
        ciliaryClearance: "Active (100%)",
        carbonMonoxide: "0.5% (Trace)"
      },
      smoker: {
        lungCapacity: "Normal Range",
        alveoliStatus: "Healthy",
        ciliaryClearance: "Normal",
        carbonMonoxide: "0.5% (Trace)"
      }
    },
    en: {
      name: "Healthy Lung",
      displayName: "Pulmonary System (Optimal State)",
      description: "The primary organ of respiration in a healthy individual. Clean, elastic, and fully functioning alveoli allow for maximum oxygen exchange.",
      function: "Extracts oxygen from the atmosphere into the bloodstream and releases carbon dioxide from the bloodstream into the air.",
      smokingEffects: "Maintains high elasticity and complete surface area. The cilia are active, continuously sweeping dust and pathogens out of the lungs.",
      diseases: [
        "None. Functioning at 100% capacity."
      ]
    },
    id_local: {
      name: "Paru-paru Sehat",
      displayName: "Sistem Paru-paru (Kondisi Optimal)",
      description: "Organ pernapasan utama pada individu sehat. Bersih, elastis, dan alveolus berfungsi penuh untuk pertukaran oksigen yang maksimal.",
      function: "Mengekstrak oksigen dari atmosfer ke dalam aliran darah dan melepaskan karbon dioksida dari aliran darah ke udara.",
      smokingEffects: "Mempertahankan elastisitas tinggi dan permukaan paru yang utuh. Silia aktif menyapu debu dan patogen keluar dari sistem pernapasan.",
      diseases: [
        "Tidak ada. Berfungsi penuh pada kapasitas 100%."
      ]
    }
  },
  {
    id: "damaged-lung",
    stats: {
      healthy: {
        lungCapacity: "4.8 - 6.0 Liters",
        alveoliStatus: "Fully Elastic & Clear",
        ciliaryClearance: "Active (100%)",
        carbonMonoxide: "0.5% (Trace)"
      },
      smoker: {
        lungCapacity: "2.2 - 3.5 Liters (Reduced)",
        alveoliStatus: "Ruptured & Rigid (Emphysema)",
        ciliaryClearance: "Disabled (Tar Clogged)",
        carbonMonoxide: "8.0% - 15.0% (Toxic)"
      }
    },
    en: {
      name: "Damaged Lung",
      displayName: "Pulmonary System (Smoker State)",
      description: "Lungs of a chronic smoker. Blackened by tar deposits, with loss of elasticity and destroyed alveolar structures.",
      function: "Respiration is severely compromised; oxygen absorption is inefficient, forcing the body to work harder to oxygenate tissues.",
      smokingEffects: "Inhaled tar coats the lung tissues. Chemicals like acrolein and formaldehyde destroy alveoli walls, making gas exchange extremely difficult. Mucus is overproduced but cannot be cleared due to damaged cilia.",
      diseases: [
        "Lung Cancer (bronchogenic carcinoma)",
        "COPD (Chronic Obstructive Pulmonary Disease)",
        "Emphysema (irreversible destruction of alveoli)",
        "Chronic Bronchitis (continuous productive cough)"
      ]
    },
    id_local: {
      name: "Paru-paru Rusak",
      displayName: "Sistem Paru-paru (Kondisi Perokok)",
      description: "Paru-paru perokok kronis. Menghitam akibat endapan tar, kehilangan elastisitas, dan rusaknya struktur alveolus.",
      function: "Pernapasan sangat terganggu; penyerapan oksigen tidak efisien, memaksa tubuh bekerja lebih keras untuk mendapatkan oksigen.",
      smokingEffects: "Tar yang dihirup melapisi jaringan paru-paru. Bahan kimia seperti akrolein dan formaldehida merusak dinding alveolus, membuat pertukaran gas sangat sulit. Lendir diproduksi berlebih tetapi tidak dapat dibersihkan akibat silia yang rusak.",
      diseases: [
        "Kanker Paru-paru (karsinoma bronkogenik)",
        "PPOK (Penyakit Paru Obstruktif Kronis)",
        "Emfisema (kerusakan kantung udara alveolus yang ireversibel)",
        "Bronkitis Kronis (batuk produktif yang berkepanjangan)"
      ]
    }
  },
  {
    id: "heart",
    stats: {
      healthy: {
        restingHeartRate: "60 - 75 BPM",
        bloodPressure: "120/80 mmHg",
        cardiacOutput: "5.0 L/min (Efficient)",
        arterialPlaque: "Minimal"
      },
      smoker: {
        restingHeartRate: "85 - 100 BPM (Elevated)",
        bloodPressure: "145/95 mmHg (Hypertension)",
        cardiacOutput: "4.2 L/min (Strained)",
        arterialPlaque: "High (Restricted flow)"
      }
    },
    en: {
      name: "Cardiovascular System (Heart)",
      displayName: "Myocardium & Coronary Vessels",
      description: "The muscular engine pumping blood through the body. It experiences immediate strain and damage from carbon monoxide and nicotine.",
      function: "Pumps oxygenated blood to all cells of the body and returns deoxygenated blood to the lungs.",
      smokingEffects: "Nicotine increases heart rate and blood pressure while carbon monoxide binds to hemoglobin, replacing oxygen. The heart is forced to beat faster and pump harder to deliver less oxygen. Coronary arteries narrow, increasing the risk of blockages.",
      diseases: [
        "Coronary Artery Disease (plaques block heart arteries)",
        "Myocardial Infarction (Heart Attack)",
        "Atherosclerosis (hardening of the arteries)",
        "Hypertension (chronic high blood pressure)"
      ]
    },
    id_local: {
      name: "Jantung & Sistem Kardiovaskular",
      displayName: "Miokardium & Pembuluh Darah Koroner",
      description: "Mesin otot yang memompa darah ke seluruh tubuh. Mengalami beban kerja berat dan kerusakan langsung akibat karbon monoksida dan nikotin.",
      function: "Memompa darah beroksigen ke seluruh sel tubuh dan mengembalikan darah miskin oksigen ke paru-paru.",
      smokingEffects: "Nikotin meningkatkan detak jantung dan tekanan darah sementara karbon monoksida berikatan dengan hemoglobin menggantikan oksigen. Jantung dipaksa memompa lebih cepat dengan kapasitas oksigen yang lebih rendah. Arteri koroner menyempit meningkatkan risiko penyumbatan.",
      diseases: [
        "Penyakit Jantung Koroner (plak menyumbat arteri jantung)",
        "Infark Miokard (Serangan Jantung)",
        "Aterosklerosis (pengerasan pembuluh darah arteri)",
        "Hipertensi (tekanan darah tinggi kronis)"
      ]
     }
  }
];

export const getOrganById = (id) => {
  return organData.find(organ => organ.id === id);
};
