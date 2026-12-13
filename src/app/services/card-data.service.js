(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['ApiFactory','$q',function(ApiFactory,$q){
this.getAllCards=function(page,limit){
var params={page:page||1,limit:limit||20};
return ApiFactory.get('/api/cards',params).then(function(data){
return data;
},function(error){
return $q.reject(error);
});
};
}]);
})();