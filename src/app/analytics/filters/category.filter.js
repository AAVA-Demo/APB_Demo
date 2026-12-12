(function(){
'use strict';
angular.module('spendingAnalytics').filter('categoryFilter',function(){
return function(input){
if(!input)return'';
return input.replace(/&/g,'and');
};
});
})();