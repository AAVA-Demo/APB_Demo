(function(){
'use strict';
angular.module('dashboardModule').filter('currency',['$filter',function($filter){
return function(amount,symbol,decimals){
if(amount===null||amount===undefined)return'';
var formatted=$filter('number')(amount,decimals||2);
return(symbol||'$')+formatted;
};
}]);
})();