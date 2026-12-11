(function(){
'use strict';
angular.module('analytics').directive('spendingChart',['$filter',function($filter){
return{
restrict:'E',
scope:{data:'<',onCategoryClick:'&'},
template:'<div><canvas id="spendingChartCanvas" width="400" height="200"></canvas></div>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chartInstance=null;
scope.$watch('data',function(newData){
if(newData&&newData.categoryBreakdown){
var labels=[];
var amounts=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
newData.categoryBreakdown.forEach(function(cat){
labels.push(cat.category);
amounts.push(cat.amount);
});
if(chartInstance){
chartInstance.destroy();
}
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:amounts,backgroundColor:colors}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
if(scope.onCategoryClick){
scope.$apply(function(){
scope.onCategoryClick({category:category});
});
}
}
}}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();