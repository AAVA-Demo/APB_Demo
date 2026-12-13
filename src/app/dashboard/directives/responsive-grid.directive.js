(function(){
'use strict';
angular.module('ccDashboardModule').directive('responsiveGrid',function(){
return{
restrict:'A',
link:function(scope,element,attrs){element.addClass('row');}
};
});
})();