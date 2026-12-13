(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardFactory',['$resource',function($resource){
return $resource('/api/cards',{userId:'@userId'},{
getCards:{method:'GET',isArray:true,interceptor:{response:function(response){
if(!response.data||response.data.length===0){
return[{cardId:'demo1',cardNumber:'****1234',creditLimit:5000,availableCredit:3000,outstandingAmount:2000,isActive:true},{cardId:'demo2',cardNumber:'****5678',creditLimit:10000,availableCredit:7000,outstandingAmount:3000,isActive:true}];
}
return response.data;
}}}
});
}]);
})();