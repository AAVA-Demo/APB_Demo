(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',['$http','$q',function($http,$q){
var baseUrl='/api';
this.get=function(endpoint){
return $http.get(baseUrl+endpoint).then(function(response){
return response.data;
}).catch(function(error){
console.error('API Error:',error);
return $q.reject(error);
});
};
this.post=function(endpoint,data){
return $http.post(baseUrl+endpoint,data).then(function(response){
return response.data;
}).catch(function(error){
console.error('API Error:',error);
return $q.reject(error);
});
};
}]);
})();