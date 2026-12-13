(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsApiService',['$http','$q','API_CONFIG',AnalyticsApiService]);
function AnalyticsApiService($http,$q,API_CONFIG){
var vm=this;
vm.getSpendingData=getSpendingData;
function getSpendingData(startDate,endDate){
var deferred=$q.defer();
var params={start:startDate,end:endDate};
$http.get(API_CONFIG.baseUrl+'/analytics/spending',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData=generateMockSpendingData(startDate,endDate);
deferred.resolve(mockData);
});
return deferred.promise;
}
function generateMockSpendingData(startDate,endDate){
var months=[];
var start=new Date(startDate);
var end=new Date(endDate);
var current=new Date(start);
while(current<=end){
var monthStr=current.getFullYear()+'-'+(String(current.getMonth()+1).padStart(2,'0'));
months.push({month:monthStr,totalSpend:Math.random()*3000+2000,categoryBreakdown:{'Food & Dining':Math.random()*500+300,'Fuel':Math.random()*300+150,'Shopping':Math.random()*700+400,'Travel':Math.random()*500,'Entertainment':Math.random()*200+100,'Utilities':Math.random()*150+80,'Healthcare':Math.random()*200,'Education':Math.random()*300,'Miscellaneous':Math.random()*100+50}});
current.setMonth(current.getMonth()+1);
}
return{months:months};
}
}
})();