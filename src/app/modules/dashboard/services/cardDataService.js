(function(){
'use strict';
angular.module('dashboardModule').factory('CardDataService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var service={};
service.getAllCards=function(){
return ApiGatewayService.get('/cards').then(function(data){
return data.cards||[];
}).catch(function(error){
console.error('Error fetching cards:',error);
return $q.reject(error);
});
};
return service;
}]);
})();