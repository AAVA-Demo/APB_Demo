(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionCategorizationService',['$http','$q',function($http,$q){
var cache=null;
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategorizedSpending=function(){
if(cache){
return $q.resolve(cache);
}
return $http.get('/api/transactions').then(function(response){
var transactions=response.data||[];
var categoryMap={};
var monthlyMap={};
CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};
});
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
cat='Miscellaneous';
}
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
var date=new Date(txn.date);
var monthKey=date.getMonth()+'-'+date.getFullYear();
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0,categoryBreakdown:[]};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
});
var totalSpend=0;
for(var key in categoryMap){
totalSpend+=categoryMap[key].totalSpend;
}
for(var key in categoryMap){
if(totalSpend>0){
categoryMap[key].percentage=(categoryMap[key].totalSpend/totalSpend)*100;
}
}
var categorySpend=[];
for(var key in categoryMap){
categorySpend.push(categoryMap[key]);
}
var monthlyTrends=[];
for(var key in monthlyMap){
monthlyTrends.push(monthlyMap[key]);
}
monthlyTrends.sort(function(a,b){
var dateA=new Date(a.year,getMonthIndex(a.month));
var dateB=new Date(b.year,getMonthIndex(b.month));
return dateA-dateB;
});
cache={categorySpend:categorySpend,monthlyTrends:monthlyTrends};
return cache;
},function(error){
return $q.reject(error);
});
};
function getMonthIndex(monthName){
var months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
return months.indexOf(monthName);
}
this.clearCache=function(){
cache=null;
};
}]);
})();