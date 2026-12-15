(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionAggregatorFactory',['$http','$q',function($http,$q){
var API_BASE='/api';
return {
aggregateByCategory:function(category,dateRange){
var params={category:category};
if(dateRange){
params.startDate=dateRange.start;
params.endDate=dateRange.end;
}
return $http.get(API_BASE+'/transactions',{params:params}).then(function(response){
var transactions=response.data.transactions||[];
var aggregated=transactions.reduce(function(acc,t){
var cat=t.category||'Miscellaneous';
if(!acc[cat]){
acc[cat]={category:cat,amount:0,transactionCount:0};
}
acc[cat].amount+=t.amount;
acc[cat].transactionCount++;
return acc;
},{});
return Object.keys(aggregated).map(function(k){return aggregated[k];});
},function(error){
return $q.reject(error);
});
},
aggregateByCard:function(dateRange){
var params={};
if(dateRange){
params.startDate=dateRange.start;
params.endDate=dateRange.end;
}
return $http.get(API_BASE+'/transactions',{params:params}).then(function(response){
var transactions=response.data.transactions||[];
var aggregated=transactions.reduce(function(acc,t){
if(!acc[t.cardId]){
acc[t.cardId]={cardId:t.cardId,cardName:t.cardName||'Unknown',totalSpend:0,categorySpending:{}};
}
acc[t.cardId].totalSpend+=t.amount;
var cat=t.category||'Miscellaneous';
if(!acc[t.cardId].categorySpending[cat]){
acc[t.cardId].categorySpending[cat]=0;
}
acc[t.cardId].categorySpending[cat]+=t.amount;
return acc;
},{});
return Object.keys(aggregated).map(function(k){return aggregated[k];});
},function(error){
return $q.reject(error);
});
},
aggregateByMonth:function(dateRange){
var params={};
if(dateRange){
params.startDate=dateRange.start;
params.endDate=dateRange.end;
}
return $http.get(API_BASE+'/transactions',{params:params}).then(function(response){
var transactions=response.data.transactions||[];
var aggregated=transactions.reduce(function(acc,t){
var date=new Date(t.date);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!acc[monthKey]){
acc[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
acc[monthKey].totalSpend+=t.amount;
var cat=t.category||'Miscellaneous';
if(!acc[monthKey].categoryBreakdown[cat]){
acc[monthKey].categoryBreakdown[cat]=0;
}
acc[monthKey].categoryBreakdown[cat]+=t.amount;
return acc;
},{});
return Object.keys(aggregated).map(function(k){return aggregated[k];}).sort(function(a,b){return a.month.localeCompare(b.month);});
},function(error){
return $q.reject(error);
});
}
};
}]);
})();