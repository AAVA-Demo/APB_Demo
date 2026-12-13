(function(){
'use strict';
angular.module('app.cardManagement')
.service('SpendAnalysisService',['$q',function($q){
var vm=this;
vm.getMonthlyTrends=function(cardId){
var mockTrends={card001:{cardId:'card001',monthlyData:[{month:'October',year:2024,totalSpend:1100,transactionCount:28},{month:'November',year:2024,totalSpend:1250,transactionCount:32},{month:'December',year:2024,totalSpend:1200,transactionCount:30}]},card002:{cardId:'card002',monthlyData:[{month:'October',year:2024,totalSpend:1600,transactionCount:35},{month:'November',year:2024,totalSpend:1900,transactionCount:40},{month:'December',year:2024,totalSpend:1800,transactionCount:38}]},card003:{cardId:'card003',monthlyData:[{month:'October',year:2024,totalSpend:850,transactionCount:22},{month:'November',year:2024,totalSpend:1000,transactionCount:26},{month:'December',year:2024,totalSpend:950,transactionCount:24}]},card004:{cardId:'card004',monthlyData:[{month:'October',year:2024,totalSpend:1300,transactionCount:30},{month:'November',year:2024,totalSpend:1500,transactionCount:34},{month:'December',year:2024,totalSpend:1400,transactionCount:32}]},card005:{cardId:'card005',monthlyData:[{month:'October',year:2024,totalSpend:1950,transactionCount:42},{month:'November',year:2024,totalSpend:2200,transactionCount:48},{month:'December',year:2024,totalSpend:2100,transactionCount:45}]}};
return $q.resolve(mockTrends[cardId]||{cardId:cardId,monthlyData:[]});
};
}]);
})();