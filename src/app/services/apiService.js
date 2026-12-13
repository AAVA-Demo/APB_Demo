(function(){
'use strict';
angular.module('creditCardApp').service('apiService',['$http','$q',function($http,$q){
const BASE_URL='/api';
this.get=function(endpoint){
return $http.get(BASE_URL+endpoint).then(function(response){
return response.data;
}).catch(function(error){
console.error('API GET Error:',error);
return $q.reject(error);
});
};
this.post=function(endpoint,data){
return $http.post(BASE_URL+endpoint,data).then(function(response){
return response.data;
}).catch(function(error){
console.error('API POST Error:',error);
return $q.reject(error);
});
};
}]);
})();