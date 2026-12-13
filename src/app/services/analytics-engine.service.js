(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.calculateCategorySpending=function(transactions){
if(!transactions||!Array.isArray(transactions)||transactions.length===0){
return CATEGORIES.map(cat=>({category:cat,totalAmount:0,transactionCount:0,percentage:0}));
}
const categoryMap={};
CATEGORIES.forEach(cat=>{
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0};
});
let totalSpend=0;
transactions.forEach(txn=>{
const cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=txn.amount||0;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount||0;
}
});
const result=CATEGORIES.map(cat=>{
const data=categoryMap[cat];
data.percentage=totalSpend>0?(data.totalAmount/totalSpend)*100:0;
return data;
});
return result;
};
this.calculateMonthlyTrends=function(transactions){
if(!transactions||!Array.isArray(transactions)||transactions.length===0){
return[];
}
const monthMap={};
transactions.forEach(txn=>{
if(!txn.transactionDate)return;
const date=new Date(txn.transactionDate);
const monthKey=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactions:[]};
}
monthMap[monthKey].totalSpend+=txn.amount||0;
monthMap[monthKey].transactions.push(txn);
});
const trends=Object.keys(monthMap).sort().map(key=>{
const monthData=monthMap[key];
const categoryBreakdown=this.calculateCategorySpending(monthData.transactions);
return{month:monthData.month,totalSpend:monthData.totalSpend,categoryBreakdown:categoryBreakdown};
});
return trends;
};
}]);
})();