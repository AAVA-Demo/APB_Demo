(function(){
'use strict';
angular.module('creditCardApp').service('categorizationService',[function(){
const self=this;
const categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],'Fuel':['gas','fuel','petrol','shell','bp'],'Shopping':['store','shop','mall','amazon','walmart'],'Travel':['airline','hotel','uber','taxi','flight'],'Entertainment':['movie','cinema','netflix','spotify','game'],'Utilities':['electric','water','internet','phone','utility'],'Healthcare':['hospital','pharmacy','doctor','clinic','health'],'Education':['school','university','course','book','tuition'],'Miscellaneous':[]};
self.categorize=function(transactions){
return transactions.map(function(txn){
if(txn.category&&txn.category!=='Miscellaneous'){
return txn;
}
const merchant=txn.merchant.toLowerCase();
const desc=txn.description.toLowerCase();
for(const cat in categoryKeywords){
const keywords=categoryKeywords[cat];
for(let i=0;i<keywords.length;i++){
if(merchant.includes(keywords[i])||desc.includes(keywords[i])){
txn.category=cat;
return txn;
}
}
}
txn.category='Miscellaneous';
return txn;
});
};
self.aggregateByCategory=function(transactions){
const categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
const total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
const result=[];
for(const cat in categoryMap){
categoryMap[cat].percentage=total>0?((categoryMap[cat].totalAmount/total)*100).toFixed(2):0;
result.push(categoryMap[cat]);
}
return result;
};
self.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0,categoryBreakdown:[]};
}
monthMap[key].totalSpend+=txn.amount;
});
const result=[];
for(const key in monthMap){
result.push(monthMap[key]);
}
return result.sort(function(a,b){return(a.year*12+parseInt(a.month))-(b.year*12+parseInt(b.month));});
};
}]);
})();