(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsProcessingService',['CATEGORY_CONSTANTS',function(CATEGORY_CONSTANTS){
const self=this;
self.aggregateByCategory=function(transactions){
if(!transactions||transactions.length===0)return[];
const categoryMap={};
CATEGORY_CONSTANTS.forEach(function(cat){
categoryMap[cat.name]={category:cat.name,totalSpend:0,transactionCount:0,percentage:0};
});
let totalSpend=0;
transactions.forEach(function(txn){
const category=txn.category||'Miscellaneous';
if(categoryMap[category]){
categoryMap[category].totalSpend+=txn.amount;
categoryMap[category].transactionCount++;
totalSpend+=txn.amount;
}
});
const result=[];
for(const key in categoryMap){
if(totalSpend>0){
categoryMap[key].percentage=(categoryMap[key].totalSpend/totalSpend)*100;
}
result.push(categoryMap[key]);
}
return result;
};
self.filterAndAggregate=function(transactions,filterObj){
let filtered=transactions;
if(filterObj.selectedCategories&&filterObj.selectedCategories.length>0){
filtered=filtered.filter(function(txn){
return filterObj.selectedCategories.indexOf(txn.category)!==-1;
});
}
if(filterObj.dateRange&&filterObj.dateRange.startDate&&filterObj.dateRange.endDate){
filtered=filtered.filter(function(txn){
const txnDate=new Date(txn.transactionDate);
return txnDate>=filterObj.dateRange.startDate&&txnDate<=filterObj.dateRange.endDate;
});
}
if(filterObj.cardId){
filtered=filtered.filter(function(txn){
return txn.cardId===filterObj.cardId;
});
}
return self.aggregateByCategory(filtered);
};
self.getTransactionsByCategory=function(transactions,category){
return transactions.filter(function(txn){
return txn.category===category;
});
};
}]);
})();