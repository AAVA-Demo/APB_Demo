(function(){
'use strict';
angular.module('dashboardModule').factory('creditCardDataFactory',['apiService','$q',function(apiService,$q){
let cachedCards=null;
function fetchCreditCards(){
if(cachedCards){
const defer=$q.defer();
defer.resolve(cachedCards);
return defer.promise;
}
return apiService.get('/creditcards').then(function(response){
cachedCards=response.data;
return cachedCards;
}).catch(function(error){
throw error;
});
}
function clearCache(){
cachedCards=null;
}
return{fetchCreditCards:fetchCreditCards,clearCache:clearCache};
}]);
})();