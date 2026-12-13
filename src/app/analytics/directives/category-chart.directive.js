(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',['CategoryEngineService',function(CategoryEngineService){
return{
restrict:'E',
scope:{chartData:'=',onSelect:'&'},
template:'<canvas id="categoryChart" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:{labels:newData.labels,datasets:[{data:newData.data,backgroundColor:newData.colors}]},options:{responsive:true,onClick:function(evt,items){
if(items.length>0){
var index=items[0]._index;
var category=newData.labels[index];
scope.$apply(function(){scope.onSelect({category:category});});
}
}}});
});
scope.$on('$destroy',function(){if(chart){chart.destroy();}});
}
};
}]);
})();