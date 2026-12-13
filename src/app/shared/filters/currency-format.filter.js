(function(){
'use strict';
angular.module('creditCardApp').filter('currencyFormat',['$filter',function($filter){
return function(amount,symbol){
if(!amount&&amount!==0)return '-';
var sym=symbol||'$';
return sym+$filter('number')(amount,2);
};
}]);
})();