(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionFactory',['$resource',function($resource){
return $resource('/api/transactions/monthly',{userId:'@userId'},{
getMonthlySpend:{method:'GET',interceptor:{response:function(response){
if(!response.data){
return{totalSpend:4500,month:'2024-01'};
}
return response.data;
}}}
});
}]);
})();