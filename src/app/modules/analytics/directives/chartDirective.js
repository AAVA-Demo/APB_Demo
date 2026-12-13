(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{
restrict:'E',scope:{categoryData:'='},template:'<canvas id="categoryChart" style="max-height:400px"></canvas>',link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('categoryData',function(newVal){
if(newVal&&newVal.categories){
var labels=newVal.categories.map(function(c){return c.categoryName;});
var data=newVal.categories.map(function(c){return c.amount;});
var colors=newVal.categories.map(function(c){return c.color||'#3498db';});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:colors,borderWidth:1}]},options:{responsive:true,maintainAspectRatio:true,legend:{position:'right'},tooltips:{callbacks:{label:function(tooltipItem,data){var label=data.labels[tooltipItem.index]||'';
var value=data.datasets[0].data[tooltipItem.index];
return label+': $'+value.toFixed(2);}}},onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=newVal.categories[index];
scope.$apply(function(){
scope.$emit('categoryClicked',category);
});
}
}}});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();