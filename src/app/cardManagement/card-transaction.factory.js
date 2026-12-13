(function(){
'use strict';
angular.module('cardManagementModule').factory('CardTransactionFactory',['$resource',function($resource){
return $resource('/api/cards/:cardId/spending',{cardId:'@cardId'},{
getCardSpending:{method:'GET',interceptor:{response:function(response){
if(!response.data){
return{cardId:'card1',monthlySpend:1500,categoryBreakdown:[{category:'Food & Dining',amount:500},{category:'Fuel',amount:300},{category:'Shopping',amount:700}],transactionCount:25,lastUpdated:new Date()};
}
return response.data;
}}}
});
}]);
})();